-- ============================================================================
-- MYTHIC FORGE IP (NOVELIP) - ENTERPRISE PRODUCTION DATABASE SCHEMA (POSTGRESQL)
-- ============================================================================
-- Designed for horizontal scalability, high-concurrency read/write operations,
-- strict data integrity, and comprehensive auditability to support millions of users.
-- ============================================================================

-- Enable UUID extension for high-scale, cryptographically secure key generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. AUTHENTICATION & ACCESS CONTROL ENUMS/TABLES
-- ============================================================================

-- User statuses representing their spiritual standing/moderation status in the pavilion
CREATE TYPE user_status_enum AS ENUM ('pending_verification', 'active', 'suspended', 'deactivated');

-- System-wide roles with specific access boundaries
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Granular permissions representing specific operational limits
CREATE TABLE permissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Many-to-Many mapping for Roles and Permissions
CREATE TABLE role_permissions (
    role_id INT REFERENCES roles(id) ON DELETE CASCADE,
    permission_id INT REFERENCES permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

-- Primary user credentials table (highly secure, minimal footprint for indexing)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL, -- Cryptographically secure bcrypt/argon2 hash
    status user_status_enum DEFAULT 'pending_verification' NOT NULL,
    two_factor_secret VARCHAR(128),
    two_factor_enabled BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Many-to-Many mapping for Users and Roles
CREATE TABLE user_roles (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role_id INT REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- ============================================================================
-- 2. USER PROFILE & INTERACTION
-- ============================================================================

-- Extended user metadata, preferences, and gamified cultivation attributes
CREATE TABLE user_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    username VARCHAR(30) UNIQUE NOT NULL CONSTRAINT username_length_check CHECK (char_length(username) >= 3),
    display_name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(512),
    bio VARCHAR(500),
    preferred_genres VARCHAR(50)[] DEFAULT '{}'::VARCHAR[] NOT NULL,
    reading_interests VARCHAR(50)[] DEFAULT '{}'::VARCHAR[] NOT NULL,
    karma_points INT DEFAULT 0 NOT NULL CONSTRAINT positive_karma CHECK (karma_points >= 0),
    cultivation_rank VARCHAR(50) DEFAULT 'Mortal' NOT NULL,
    is_author_onboarded BOOLEAN DEFAULT FALSE NOT NULL,
    is_reader_onboarded BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Session storage supporting persistent login tokens
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    ip_address INET,
    user_agent VARCHAR(512),
    is_remembered BOOLEAN DEFAULT FALSE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    last_active_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Email verification lifecycle records
CREATE TABLE email_verifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(128) UNIQUE NOT NULL,
    code VARCHAR(6) NOT NULL, -- 6-digit numeric/alphanumeric code
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    verified_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Secure Password Reset Lifecycles
CREATE TABLE password_resets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(128) UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    used_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Linked Social logins for OAuth identity matching (e.g. Google, Discord, Apple)
CREATE TABLE social_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(50) NOT NULL, -- 'google', 'discord', 'apple'
    provider_user_id VARCHAR(100) NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (provider, provider_user_id)
);

-- User follow graph mapping networks of community influence
CREATE TABLE user_follows (
    follower_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    followed_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (follower_id, followed_id),
    CONSTRAINT self_follow_prevention CHECK (follower_id <> followed_id)
);

-- ============================================================================
-- 3. NOVELS, CHAPTERS, LORE & TAGS
-- ============================================================================

-- Novel release stages
CREATE TYPE novel_status_enum AS ENUM ('draft', 'active', 'completed', 'paused', 'hiatus');

-- Visibility limitations of books/chapters
CREATE TYPE visibility_enum AS ENUM ('public', 'private', 'restricted', 'premium_early_access');

-- Genres system of standard taxonomy categories
CREATE TABLE genres (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255),
    icon_name VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Flexible user-generated and editor-approved Tags
CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Novel metadata schema (Core scripture information)
CREATE TABLE novels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT, -- Prevent deleting author if they have books
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL,
    synopsis TEXT NOT NULL,
    cover_image_url VARCHAR(512),
    status novel_status_enum DEFAULT 'draft' NOT NULL,
    visibility visibility_enum DEFAULT 'public' NOT NULL,
    language_code VARCHAR(10) DEFAULT 'en' NOT NULL,
    rating_cache NUMERIC(3, 2) DEFAULT 0.00 NOT NULL,
    reviews_count INT DEFAULT 0 NOT NULL,
    views_count BIGINT DEFAULT 0 NOT NULL,
    word_count INT DEFAULT 0 NOT NULL,
    chapters_count INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (author_id, slug)
);

-- Many-to-Many mappings for Novels and Genres
CREATE TABLE novel_genres (
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    genre_id INT REFERENCES genres(id) ON DELETE CASCADE,
    PRIMARY KEY (novel_id, genre_id)
);

-- Many-to-Many mappings for Novels and Tags
CREATE TABLE novel_tags (
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    tag_id INT REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (novel_id, tag_id)
);

-- Chapters schema supporting granular releases
CREATE TYPE chapter_status_enum AS ENUM ('draft', 'published', 'scheduled');
CREATE TYPE chapter_pricing_enum AS ENUM ('free', 'premium_coins');

CREATE TABLE chapters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL,
    content TEXT NOT NULL, -- For high volume, content can be stored in object store and referenced via URL, or stored as compressed text
    chapter_number INT NOT NULL,
    status chapter_status_enum DEFAULT 'draft' NOT NULL,
    pricing_type chapter_pricing_enum DEFAULT 'free' NOT NULL,
    coin_price INT DEFAULT 0 NOT NULL CONSTRAINT non_negative_price CHECK (coin_price >= 0),
    scheduled_publish_at TIMESTAMP WITH TIME ZONE,
    word_count INT DEFAULT 0 NOT NULL,
    views_count BIGINT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (novel_id, chapter_number)
);

-- ============================================================================
-- 4. READER ACTIVITY & ENGAGEMENT
-- ============================================================================

-- Personal Reading lists / collections created by readers
CREATE TABLE library_collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    is_private BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Many-to-Many mapping of Novels inside Library Collections
CREATE TABLE collection_items (
    collection_id UUID REFERENCES library_collections(id) ON DELETE CASCADE,
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    position INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (collection_id, novel_id)
);

-- Quick Bookmarks mapping a reader to a novel shelf
CREATE TABLE bookmarks (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (user_id, novel_id)
);

-- Unified Likes table modeling support across all targets to keep schema lightweight
CREATE TYPE like_target_enum AS ENUM ('novel', 'chapter', 'comment', 'review');

CREATE TABLE likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_type like_target_enum NOT NULL,
    target_id UUID NOT NULL, -- Target could map to novels.id, chapters.id, comments.id or reviews.id
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (user_id, target_type, target_id)
);

-- Comments engine supporting threading and sub-replies
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES comments(id) ON DELETE CASCADE, -- Self reference for multi-nested comments
    content TEXT NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Reviews and detailed star ratings left by readers on books
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    overall_rating NUMERIC(2, 1) NOT NULL CONSTRAINT check_overall CHECK (overall_rating >= 1.0 AND overall_rating <= 5.0),
    story_rating NUMERIC(2, 1) NOT NULL CONSTRAINT check_story CHECK (story_rating >= 1.0 AND story_rating <= 5.0),
    character_rating NUMERIC(2, 1) NOT NULL CONSTRAINT check_char CHECK (character_rating >= 1.0 AND character_rating <= 5.0),
    world_rating NUMERIC(2, 1) NOT NULL CONSTRAINT check_world CHECK (world_rating >= 1.0 AND world_rating <= 5.0),
    is_pinned BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (user_id, novel_id)
);

-- Live granular reading progress tracking to sync across all devices seamlessly
CREATE TABLE reading_progress (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    last_read_chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    scroll_position INT DEFAULT 0 NOT NULL, -- Scroll pixel index or paragraph coordinate
    progress_percent NUMERIC(5, 2) DEFAULT 0.00 NOT NULL CONSTRAINT check_percent CHECK (progress_percent >= 0.00 AND progress_percent <= 100.00),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (user_id, novel_id)
);

-- Real-time notification logs
CREATE TYPE notification_type_enum AS ENUM ('system', 'comment_reply', 'new_chapter', 'billing', 'moderation', 'level_up');

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    type notification_type_enum DEFAULT 'system' NOT NULL,
    source_type VARCHAR(50), -- Tells the FE which router target (e.g. 'chapter', 'comment')
    source_id UUID,          -- Links directly to the entity target ID
    is_read BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- ============================================================================
-- 5. WORLD-BUILDING ENGINE & AUTHOR UTILITIES
-- ============================================================================

-- Categories for the Story Bible / World Database
CREATE TABLE world_building_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (novel_id, name)
);

-- Entities inside the Story Bible (e.g. "Qi Refining Realm", "Imperial Capital Sect", "MC Profile")
CREATE TABLE world_building_entities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES world_building_categories(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    summary TEXT,
    content JSONB NOT NULL DEFAULT '{}'::JSONB, -- Contains attributes, lore, relationships, cultivation system configurations
    is_archived BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Aggregated author performance logs for rapid chart feeds
CREATE TABLE author_analytics_daily (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    views_count INT DEFAULT 0 NOT NULL,
    stars_gained INT DEFAULT 0 NOT NULL,
    revenue_cents BIGINT DEFAULT 0 NOT NULL,
    active_readers INT DEFAULT 0 NOT NULL,
    log_date DATE DEFAULT CURRENT_DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE (novel_id, log_date)
);

-- ============================================================================
-- 6. MONETIZATION & SUBSCRIPTIONS
-- ============================================================================

-- User virtual currencies / billing wallets
CREATE TABLE wallets (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    coin_balance INT DEFAULT 0 NOT NULL CONSTRAINT balance_limit CHECK (coin_balance >= 0),
    premium_tier_expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Monetary packages or premium membership types
CREATE TABLE subscription_plans (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description TEXT,
    price_cents INT NOT NULL CONSTRAINT positive_price CHECK (price_cents > 0),
    billing_interval VARCHAR(20) DEFAULT 'monthly' NOT NULL, -- 'monthly', 'yearly'
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Active subscriptions binding profiles to continuous tiers
CREATE TABLE user_subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    plan_id INT NOT NULL REFERENCES subscription_plans(id) ON DELETE RESTRICT,
    status VARCHAR(50) NOT NULL, -- 'active', 'canceled', 'past_due', 'unpaid'
    starts_at TIMESTAMP WITH TIME ZONE NOT NULL,
    ends_at TIMESTAMP WITH TIME ZONE NOT NULL,
    stripe_subscription_id VARCHAR(100) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Transaction log of real currency conversions (Stripe, Google Pay, Apple Pay)
CREATE TYPE transaction_status_enum AS ENUM ('pending', 'completed', 'failed', 'refunded');

CREATE TABLE payment_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    amount_cents INT NOT NULL CONSTRAINT check_payment_amount CHECK (amount_cents > 0),
    coin_amount INT DEFAULT 0 NOT NULL,
    status transaction_status_enum DEFAULT 'pending' NOT NULL,
    gateway VARCHAR(50) DEFAULT 'stripe' NOT NULL,
    gateway_transaction_id VARCHAR(255) UNIQUE,
    metadata JSONB DEFAULT '{}'::JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Single logs indicating coin unlocks for paid chapters
CREATE TABLE chapter_purchases (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE RESTRICT,
    coins_spent INT NOT NULL CONSTRAINT check_spent CHECK (coins_spent >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (user_id, chapter_id)
);

-- Royalty and system split distribution accounts for Authors
CREATE TYPE earning_source_enum AS ENUM ('premium_pool_share', 'chapter_purchase', 'reader_donation');

CREATE TABLE author_earnings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE RESTRICT,
    source_type earning_source_enum NOT NULL,
    source_id UUID NOT NULL, -- References the associated payment or coin consumption record
    gross_amount_cents INT NOT NULL CONSTRAINT positive_gross CHECK (gross_amount_cents >= 0),
    author_cut_cents INT NOT NULL CONSTRAINT positive_cut CHECK (author_cut_cents >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT check_cut_limit CHECK (author_cut_cents <= gross_amount_cents)
);

-- Payout history showing direct bank transfers to Authors
CREATE TYPE payout_status_enum AS ENUM ('queued', 'processing', 'completed', 'failed');

CREATE TABLE author_payout_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    amount_cents INT NOT NULL CONSTRAINT minimum_payout CHECK (amount_cents >= 5000), -- $50 minimum payout threshold
    status payout_status_enum DEFAULT 'queued' NOT NULL,
    payout_method VARCHAR(50) NOT NULL, -- 'stripe_connect', 'paypal', 'bank_wire'
    destination_account VARCHAR(100) NOT NULL, -- Encrypted or masked account ID
    processed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- ============================================================================
-- 7. MODERATION, QUALITY CONTROL & ADMINISTRATIVE AUDITS
-- ============================================================================

-- Content flags / complaints registered by the community
CREATE TYPE report_status_enum AS ENUM ('pending', 'under_review', 'resolved', 'dismissed');

CREATE TABLE content_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL, -- Keeping report even if reporter deletes account
    item_type like_target_enum NOT NULL, -- Reusing target enum: 'novel', 'chapter', 'comment', 'review'
    item_id UUID NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'plagiarism', 'hate_speech', 'harassment', 'nsfw', 'spam'
    description TEXT NOT NULL,
    status report_status_enum DEFAULT 'pending' NOT NULL,
    assigned_moderator_id UUID REFERENCES users(id) ON DELETE SET NULL,
    resolution_details TEXT,
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Active restriction list keeping tracks of suspended IPs and accounts
CREATE TABLE user_bans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    banned_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    reason TEXT NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE, -- NULL value represents eternal/permanent ban
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Comprehensive administrative audit log matching compliance needs
CREATE TABLE administrative_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL, -- e.g. 'DELETE_COMMENT', 'BAN_USER', 'FORCE_VISIBILITY_PRIVATE'
    target_type VARCHAR(50) NOT NULL, -- e.g. 'user', 'comment', 'novel'
    target_id UUID NOT NULL,
    ip_address INET,
    metadata JSONB DEFAULT '{}'::JSONB NOT NULL, -- Captures old values vs new values
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);


-- ============================================================================
-- 8. INDEXES FOR EXTREME PERFORMANCE & LOOKUP OPTIMIZATION
-- ============================================================================

-- User lookup & credential index
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_user_profiles_username ON user_profiles(username);

-- Active session token and expiration lookup index
CREATE UNIQUE INDEX idx_user_sessions_token ON user_sessions(session_token);
CREATE INDEX idx_user_sessions_expire ON user_sessions(expires_at) WHERE expires_at > CURRENT_TIMESTAMP;

-- Verification token fast-path
CREATE INDEX idx_email_verifications_token ON email_verifications(token);
CREATE INDEX idx_password_resets_token ON password_resets(token);

-- Novels catalog filters and full-text search
CREATE INDEX idx_novels_status_visibility ON novels(status, visibility) WHERE status = 'active' AND visibility = 'public';
CREATE INDEX idx_novels_rating ON novels(rating_cache DESC);
CREATE INDEX idx_novels_views ON novels(views_count DESC);
CREATE INDEX idx_novels_created ON novels(created_at DESC);
-- Trigram index for ultra-fast title fuzzy queries
CREATE INDEX idx_novels_title_trgm ON novels USING gin (title gin_trgm_ops) WHERE visibility = 'public';

-- Chapter sorting and retrieval performance (critical path)
CREATE INDEX idx_chapters_lookup ON chapters(novel_id, status, chapter_number) WHERE status = 'published';
CREATE INDEX idx_chapters_scheduled ON chapters(scheduled_publish_at) WHERE status = 'scheduled';

-- Reader logs & bookmark synchronization performance
CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
CREATE INDEX idx_reading_progress_sync ON reading_progress(user_id, updated_at DESC);

-- Engagement, likes and thread reviews lookup efficiency
CREATE INDEX idx_likes_target ON likes(target_type, target_id);
CREATE INDEX idx_comments_hierarchy ON comments(chapter_id, parent_id, created_at DESC) WHERE is_deleted = FALSE;
CREATE INDEX idx_reviews_novel ON reviews(novel_id, overall_rating DESC);

-- World-building / Bible indexing
CREATE INDEX idx_wb_entities_category ON world_building_entities(category_id);

-- Monetization matching transaction patterns
CREATE INDEX idx_transactions_user ON payment_transactions(user_id, status);
CREATE INDEX idx_transactions_gateway ON payment_transactions(gateway_transaction_id);
CREATE INDEX idx_earnings_author ON author_earnings(author_id, created_at DESC);

-- Moderation pipeline logs
CREATE INDEX idx_reports_status ON content_reports(status, created_at DESC) WHERE status = 'pending';


-- ============================================================================
-- 9. DYNAMIC TRIGGER PROCEDURES FOR TIMESTAMP SYNCHRONIZATION & CACHING
-- ============================================================================

-- Procedure to automatically bump updated_at values on write events
CREATE OR REPLACE FUNCTION set_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = CURRENT_TIMESTAMP;
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply update trigger to core entities
CREATE TRIGGER trigger_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_user_profiles_updated_at BEFORE UPDATE ON user_profiles FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_novels_updated_at BEFORE UPDATE ON novels FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_chapters_updated_at BEFORE UPDATE ON chapters FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_comments_updated_at BEFORE UPDATE ON comments FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_world_building_entities_updated_at BEFORE UPDATE ON world_building_entities FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_wallets_updated_at BEFORE UPDATE ON wallets FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_user_subscriptions_updated_at BEFORE UPDATE ON user_subscriptions FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();
CREATE TRIGGER trigger_payment_transactions_updated_at BEFORE UPDATE ON payment_transactions FOR EACH ROW EXECUTE FUNCTION set_updated_at_column();


-- Trigger procedure to automatically update Novel metrics counts when chapters are altered
CREATE OR REPLACE FUNCTION recalculate_novel_metrics_on_chapter_change()
RETURNS TRIGGER AS $$
BEGIN
    IF (TG_OP = 'INSERT') THEN
        UPDATE novels
        SET 
            chapters_count = chapters_count + 1,
            word_count = word_count + COALESCE(NEW.word_count, 0)
        WHERE id = NEW.novel_id;
    ELSIF (TG_OP = 'DELETE') THEN
        UPDATE novels
        SET 
            chapters_count = GREATEST(0, chapters_count - 1),
            word_count = GREATEST(0, word_count - COALESCE(OLD.word_count, 0))
        WHERE id = OLD.novel_id;
    ELSIF (TG_OP = 'UPDATE') THEN
        IF (OLD.word_count <> NEW.word_count) THEN
            UPDATE novels
            SET word_count = GREATEST(0, word_count - OLD.word_count + NEW.word_count)
            WHERE id = NEW.novel_id;
        END IF;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_chapters_novel_metrics_sync
AFTER INSERT OR UPDATE OR DELETE ON chapters
FOR EACH ROW EXECUTE FUNCTION recalculate_novel_metrics_on_chapter_change();


-- Trigger procedure to keep aggregate ratings cache updated on review submissions
CREATE OR REPLACE FUNCTION recalculate_novel_rating_cache()
RETURNS TRIGGER AS $$
DECLARE
    avg_rating NUMERIC(3, 2);
    total_reviews INT;
BEGIN
    IF (TG_OP = 'INSERT' OR TG_OP = 'UPDATE') THEN
        SELECT COALESCE(AVG(overall_rating), 0.00), COUNT(*)
        INTO avg_rating, total_reviews
        FROM reviews
        WHERE novel_id = NEW.novel_id;
        
        UPDATE novels
        SET 
            rating_cache = avg_rating,
            reviews_count = total_reviews
        WHERE id = NEW.novel_id;
    ELSIF (TG_OP = 'DELETE') THEN
        SELECT COALESCE(AVG(overall_rating), 0.00), COUNT(*)
        INTO avg_rating, total_reviews
        FROM reviews
        WHERE novel_id = OLD.novel_id;
        
        UPDATE novels
        SET 
            rating_cache = avg_rating,
            reviews_count = total_reviews
        WHERE id = OLD.novel_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_reviews_rating_cache_sync
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW EXECUTE FUNCTION recalculate_novel_rating_cache();
