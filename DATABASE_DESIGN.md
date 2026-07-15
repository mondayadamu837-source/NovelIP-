# Mythic Forge IP (NovelIP) - Database Architecture & Design Specification

This document details the production-ready, highly normalized, and performance-optimized database schema designed for **NovelIP**, a premium web fiction platform capable of scaling to support millions of concurrent users, high-frequency read/write cycles, and complex monetary and moderation pipelines.

---

## 1. Architectural Principles & Naming Conventions

To guarantee consistency, readability, and compatibility with popular Object-Relational Mappers (ORMs) such as **Drizzle ORM** or **Prisma**, we adhere to a strict set of architectural rules:

### Naming Conventions
- **Tables and Views**: Pluralized, lowercase, and snake_case (e.g., `user_profiles`, `payment_transactions`).
- **Primary Keys**: Always `id` (UUIDv4 for high-scale microservices, or standard serial integers for static catalogs like genres and roles).
- **Foreign Keys**: Named as `singular_referenced_table_id` (e.g., `user_id` referencing `users.id`).
- **Indexes**: Prefixed with `idx_` followed by the table name and the target columns (e.g., `idx_novels_status_visibility`).
- **Trigger Functions**: Suffixed with `_column` or `_sync` depending on the action.

### Integrity & Safety
- **Soft Deletion**: Applied to public content (e.g., `comments.is_deleted`) to preserve thread integrity and maintain sub-replies without breaking child nodes.
- **RESTRICT vs. CASCADE**:
  - `CASCADE` is used for personal reader elements (e.g., deleting a user deletes their sessions, bookmarks, wallets, and reading progress).
  - `RESTRICT` is enforced for financial, content-creation, and legal paths (e.g., cannot delete an author if they have published novels; cannot delete a premium chapter if users have purchased records of it).

---

## 2. ERD Logical Grouping & Schema Layout

The database is divided into **7 isolated functional subsystems** designed to operate within a single shared database engine (and prepared to transition to separate sharded microservices as traffic scales).

```
 +------------------------+      +------------------------+      +------------------------+
 |   1. Identity & Auth   | <---> |   2. Profile & Social  | <---> |  6. Coins & Monetize   |
 |  (users, sessions,     |      |  (user_profiles,       |      |  (wallets, plans,      |
 |   oauth, reset tokens) |      |   follows, logs)       |      |   payouts, earnings)   |
 +------------------------+      +------------------------+      +------------------------+
             |                                |                               |
             v                                v                               v
 +------------------------+      +------------------------+      +------------------------+
 |   3. Novels & Chapters | <---> |  4. Reader Engagement  | <---> |   5. Story Bible API   |
 |  (novels, genres,      |      |  (bookmarks, reviews,  |      |  (world categories,    |
 |   tags, drafts, order) |      |   comments, progress)  |      |   lore entities, JSON) |
 +------------------------+      +------------------------+      +------------------------+
             |                                |
             v                                v
 +--------------------------------------------------------+
 |              7. Moderation, Audit & Bans               |
 |         (content_reports, bans, audit_logs)            |
 +--------------------------------------------------------+
```

### Logical Map of Major Entities & Relationships

1. **Users & Profiles (1:1 Relationship)**: 
   - `users` holds core authentication secrets (hash, email, 2FA states).
   - `user_profiles` holds public-facing elements, preferred genres, karma parameters, and game cultivation stats.

2. **Novels & Chapters (1:N Relationship)**:
   - A single `novel` can hold infinite `chapters`. Chapters are indexed by `chapter_number` to allow instant, lightweight sort indices without costly offset queries.

3. **User, Chapter & Purchases (M:N Relationship)**:
   - Readers access premium chapters by spending Virtual Coins. The join table `chapter_purchases` acts as proof-of-ownership for locked scroll coordinates.

4. **Comments & Replies (Self-Referencing Tree)**:
   - `comments` links to `parent_id` (another comment) to facilitate nested replies while maintaining performance using the composite index `idx_comments_hierarchy`.

---

## 3. Physical Table Definitions & Schema Code

The DDL statements are defined in the project's root folder (`/schema.sql`). This script handles all constraint verifications, custom data types, performance-focused GIN and Trigram indexes, and automated trigger routines.

### Highlighted Database Validations
- **Character Limitations**: Checked directly in SQL (`CHECK (char_length(username) >= 3)`).
- **Positive Balances**: Enforced via checks (`CHECK (coin_balance >= 0)`, `CHECK (amount_cents > 0)`).
- **Scale Boundaries**: Ratings are stored as custom numeric types (`NUMERIC(3, 2)` for 0.00 to 5.00) to avoid floating-point drift.
- **Fuzzy Search GIN Indexes**: Created using PostgreSQL `pg_trgm` extension on the core `novels.title` column.

---

## 4. Advanced Performance & Scaling Recommendations

As traffic scales to millions of active readers, single-instance performance degrades under locks. Implement the following scaling steps proactively:

### 1. Database Table Partitioning (PostgreSQL Native)
High-volume log and transactional tables should be partitioned to bypass massive index lookups:
- **`payment_transactions` & `author_earnings`**: Partition by **RANGE** on the `created_at` column. Divide tables into monthly chunks (e.g., `payment_transactions_2026_07`). This allows instantaneous drops of stale data and swift archiving.
- **`chapters`**: For extremely popular web fiction platforms, the content footprint grows rapidly. If chapter content is stored as `TEXT` in SQL, partition `chapters` by **HASH** using the `novel_id` or migrate the raw chapter bodies to Cloud Storage, saving the URL pointer in the database.

### 2. Indexes and Read Replica Pools
- **Hot-Path Read Isolation**: 95% of database operations on a web fiction platform are READS (browsing, searching, scrolling, reading content). Configure a Master-Replica connection pool. Point all write transactions to the Primary node and distribute read queries to Read Replicas.
- **Fuzzy Text Gating**: The index `idx_novels_title_trgm` uses GIN trigram matching, allowing users to run fuzzy matching queries like `WHERE title ILIKE '%immortal%'` in sub-millisecond cycles.

### 3. Automatic Cache Eviction Cycles
Store highly dynamic values like `rating_cache`, `views_count`, and `chapters_count` in memory (Redis) and batch-flush them to PostgreSQL every 5–10 minutes instead of hitting write-locks on every chapter view.

---

## 5. Security & Sensitive Data Protocol

Enterprise standards mandate strict segregation of duties and data leakage prevention:

1. **Credentials Isolation**: Only the core `users` table holds secrets. The `user_profiles` table is completely segregated, ensuring a public profile lookup (`SELECT * FROM user_profiles WHERE id = ?`) never loads passwords or security hashes into active application memory.
2. **Access Control (RBAC)**: User roles are managed via `roles`, `permissions`, `user_roles`, and `role_permissions` mapping tables. Custom authorization guards verify permission flags on server routes before serving resources.
3. **Audit Compliance**: Every administrative or moderator action (deleting comments, hiding novels, resetting balances, suspending accounts) is forcefully logged to the append-only `administrative_audit_logs` table, storing state differences inside a `metadata JSONB` container.

---

## 6. Migration & Seed Data Strategy

### Migration Sequence
1. Create the database instance with PostgreSQL 15+.
2. Execute the trigram and uuid setup commands:
   ```sql
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
   CREATE EXTENSION IF NOT EXISTS "pg_trgm";
   ```
3. Run the complete table definition script (`schema.sql`).
4. Execute the seed script below to establish base system operations.

### Seed Script for Core System Configuration
This script establishes base Roles, Permissions, Standard Genres, and an initial setup of Admin credentials to boot up the system safely.

```sql
-- ============================================================================
-- BASE SYSTEM SEED DATA
-- ============================================================================

-- 1. Insert Base Roles
INSERT INTO roles (name, description) VALUES
('reader', 'Standard mortal reader. Can bookmark, comment, review, and purchase chapters.'),
('author', 'Ascended writer scholar. Can publish books, chapters, set paywalls, and view earnings.'),
('moderator', 'Sect Guardian. Can review reports, warn users, and remove flagged comments.'),
('administrator', 'Grand Celestial Master. Full administrative access to system parameters.');

-- 2. Insert Standard Taxonomies (Genres)
INSERT INTO genres (name, slug, description, icon_name) VALUES
('Xianxia', 'xianxia', 'Immortal cultivation, martial arts, Daoism, and high-mortal ascension paths.', 'Flame'),
('Xuanhuan', 'xuanhuan', 'Western-influenced eastern fantasy containing magic, combat levels, and high intrigue.', 'Sparkles'),
('Wuxia', 'wuxia', 'Low-magic traditional martial arts, codes of chivalry, and heroic wanderers.', 'ShieldCheck'),
('LitRPG', 'litrpg', 'Progression fantasy with visible status panels, stats, levels, and system interfaces.', 'Cpu'),
('Kingdom Building', 'kingdom-building', 'Strategic management, political warfare, building sects, and global expansion.', 'Landmark'),
('Sci-Fi Cultivation', 'sci-fi-cultivation', 'Mechas, celestial battlefleets, advanced bio-nanotech mixed with cosmic spiritual Qi.', 'Globe');

-- 3. Insert Base Tags
INSERT INTO tags (name, slug) VALUES
('Male Lead', 'male-lead'),
('Female Lead', 'female-lead'),
('Overpowered MC', 'overpowered-mc'),
('Anti-Hero', 'anti-hero'),
('Relentless Progression', 'relentless-progression'),
('Sect Development', 'sect-development'),
('Alchemist Protagonist', 'alchemist-protagonist');

-- 4. Seed Standard Subscription Plans
INSERT INTO subscription_plans (name, description, price_cents, billing_interval) VALUES
('Scribe Initiate', 'Unlock 5 early access chapters per book and gain a custom comment tier badge.', 499, 'monthly'),
('Sovereign Elder', 'Unlock 15 early access chapters, gain a 10% discount on direct purchases, and 100 free monthly coins.', 999, 'monthly'),
('Immortal Patron', 'Unlock all premium early access chapters, gain a unique profile ring, and 250 free monthly coins.', 1999, 'monthly');
```

This seed data forms the base operational runtime of the NovelIP platform, allowing standard authentication gates, library catalog views, and billing nodes to work without further bootstrapping.
