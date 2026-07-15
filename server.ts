import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

// Load environment variables
dotenv.config();

// Validate and initialize Gemini API Client
const apiKey = process.env.GEMINI_API_KEY;

// Lazy initialization of the Gemini SDK Client (Good Pattern)
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const app = express();
const PORT = 3000;

// Middleware for JSON parsing
app.use(express.json({ limit: "10mb" }));

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV || "development", hasApiKey: !!apiKey });
});

// API: AI Scribe writing assistant proxy
app.post("/api/ai/writing-assistant", async (req, res) => {
  try {
    const {
      action,
      genre = "Xianxia",
      stylePreference = "Vivid/Poetic",
      prompt = "",
      selectedText = "",
      fullChapterText = "",
      brainstormingCategory = "",
      worldBuildingTask = "",
      isAiEnabled = true,
    } = req.body;

    // Check if user disabled AI features entirely (Requirement 6)
    if (!isAiEnabled) {
      return res.status(400).json({
        success: false,
        error: "AI Writing Assistant is currently deactivated by the author's control panel settings.",
      });
    }

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        error: "Celestial Key Missing: The GEMINI_API_KEY is not configured in this realm's Settings > Secrets panel. Please check your secrets configurations.",
      });
    }

    // Build specialized prompt depending on the author action
    let systemInstruction = "You are the primary literary assistant, editor, and brainstorming companion for high-quality creative fiction. Your prose is immersive, sophisticated, and perfectly suited to the chosen genre.";
    let queryPrompt = "";

    switch (action) {
      case "rewrite":
        systemInstruction = "You are a master of prose style and literary revisions. Rewrite selected texts according to precise author requests.";
        queryPrompt = `The author has requested a rewrite of the following text fragment.
Target Genre: ${genre}
Author Style Preference: ${stylePreference}
Author's Revision Instructions: "${prompt}"

Original Passage:
"${selectedText}"

Context of the surrounding chapter (for continuity and style consistency):
---
${fullChapterText.slice(0, 4000)}
---

Task: Rewrite the passage to make it dramatic, polished, and fully in line with the instructions, genre, and style. Keep the narrative meaning identical while elevating the aesthetic value.`;
        break;

      case "expand":
        systemInstruction = "You are a creative writer who specializes in detailed sensory enrichment, pacing control, and descriptive expansion.";
        queryPrompt = `The author wants you to expand this text fragment. Flesh out sensory details, character micro-actions, emotional resonance, and scenic descriptions to create a highly immersive segment.
Target Genre: ${genre}
Style Preference: ${stylePreference}
Author Guidelines: "${prompt}"

Text Fragment to Expand:
"${selectedText || "(No selection made, expanding chapter context)"}"

Surrounding Chapter Context:
---
${fullChapterText.slice(0, 4000)}
---

Task: Expand this fragment into 2-4 highly immersive and narrative-dense paragraphs.`;
        break;

      case "grammar":
        systemInstruction = "You are an expert copyeditor who polishes spelling, grammar, and typos without changing the author's voice or stylistic choices.";
        queryPrompt = `Perform a grammar and copyedit check on this text fragment. Correct spelling, punctuation, sentence flow, and tense errors. Retain the specific voice, names, and style.
Target Genre: ${genre}

Passage to Edit:
"${selectedText}"`;
        break;

      case "style":
        systemInstruction = "You are an advanced creative writing coach. You focus on removing clichés, enhancing vocabulary, improving sentence flow, and highlighting themes.";
        queryPrompt = `Review and dramatically enhance the literary style and sentence rhythm of this passage.
Target Genre: ${genre}
Style Preference: ${stylePreference}
Author Instructions: "${prompt}"

Passage to Elevate:
"${selectedText}"

Task: Elevate the wording, flow, and prose elegance. Ensure the result remains faithful to the core plot point.`;
        break;

      case "tone":
        systemInstruction = "You are an expert in literary atmosphere and emotional tone adjustments.";
        queryPrompt = `Adjust the atmosphere and emotional tone of the following passage to perfectly match the requested vibe: "${prompt}".
Target Genre: ${genre}
Style Preference: ${stylePreference}

Original Passage:
"${selectedText}"

Task: Infuse the target atmosphere (e.g. suspenseful, sorrowful, grandiose, mythic, cozy, dark, romantic, battle-heavy) into the prose.`;
        break;

      case "dialogue":
        systemInstruction = "You are a specialized script and dialogue doctor. You refine dialogue lines to make them natural, punchy, and characterful, adding vivid action beats.";
        queryPrompt = `Refine and polish the dialogue in this fragment. Eliminate clunky lines, add distinctive character voice quirks, and integrate immersive action beats or micro-expressions during the conversation.
Target Genre: ${genre}
Author Guidelines: "${prompt}"

Original Passage:
"${selectedText}"

Surrounding Chapter Context:
---
${fullChapterText.slice(0, 4000)}
---`;
        break;

      case "simplify":
        systemInstruction = "You are a senior editor focusing on prose clarity, conciseness, and reducing purple prose while retaining descriptive power.";
        queryPrompt = `Simplify this text fragment. Make it concise, elegant, and punchy. Prune over-complicated structures and redundant words.
Passage:
"${selectedText}"`;
        break;

      case "brainstorm":
        systemInstruction = "You are a highly imaginative creative brainstorming generator for fantasy, wuxia, xianxia, sci-fi, romance, and thrillers. You provide unique, genre-perfect suggestions.";
        queryPrompt = `Provide 8-10 fresh, highly creative brainstorming concepts. Avoid clichés; instead, provide original, immersive ideas that fit the world criteria.
Target Category: ${brainstormingCategory || "General Ideas"}
Genre Context: ${genre}
Style Preference: ${stylePreference}
Author Instructions: "${prompt}"
Existing Story Context (for consistency):
---
${fullChapterText.slice(0, 3000)}
---

Task: Generate names, terms, titles, concepts, plot hooks, or conflicts based on the request. Use bullet points and clear, evocative headers.`;
        break;

      case "worldBuilding":
        systemInstruction = "You are an expert worldbuilding and lore consistency expert. You help structure codex entries, character sheets, and relational maps.";
        queryPrompt = `Construct a detailed worldbuilding/bible entry or verify lore continuity.
Task: ${worldBuildingTask || "Worldbuilding Support"}
Genre Context: ${genre}
Author Query: "${prompt}"
Active Chapter Draft:
---
${fullChapterText.slice(0, 3000)}
---

Task: Produce structured, detailed, and lore-consistent notes. Highlight connections to existing characters, places, and rules.`;
        break;

      case "chapterIntelligence":
        systemInstruction = "You are an elite literary critic, developmental editor, and continuity guardian. You analyze draft chapters for summary, outline, pacing, plot holes, and repetition.";
        queryPrompt = `Perform a comprehensive, clinical, yet encouraging developmental critique and analysis on the following chapter draft.
Target Genre: ${genre}
Author Preference: ${stylePreference}

Complete Chapter Draft:
---
${fullChapterText}
---

Task: Analyze for:
1. Chapter Summary and concise Scene Outline.
2. Continuity check (identify any logic contradictions or sudden unexplained character changes).
3. Plot hole detection (issues with rules of power, timelines, or character knowledge).
4. Pacing feedback (sections that drag, or are rushed).
5. Unclear pronoun or reference warnings (who is "he" or "she" referring to in busy scenes).
6. Repetition check (identify any over-utilized vocabulary words).

Make the analysis constructive and actionable.`;
        break;

      default:
        return res.status(400).json({ success: false, error: `Invalid AI Action: ${action}` });
    }

    // Initialize Gemini client & request content
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: queryPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestion: {
              type: Type.STRING,
              description: "The primary generated suggestions, rewritten prose, or brainstormed ideas. Use markdown formatting for lists or structures.",
            },
            explanation: {
              type: Type.STRING,
              description: "A summary explaining what was modified, the logic behind the brainstormed concepts, or copyedit correction reasons.",
            },
            confidence: {
              type: Type.INTEGER,
              description: "Confidence rating (from 0 to 100) indicating how well the response satisfies the instructions, genre constraints, and stylistic alignment.",
            },
            warnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Any plot holes, continuity, logic, or pronoun ambiguity warnings identified (especially during chapter intelligence).",
            },
            pacingFeedback: {
              type: Type.STRING,
              description: "Quick summary of narrative pacing (e.g., 'Pacing is excellent. The transitions feel smooth and match the tense action.')",
            },
            repetitiveWords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Excessively repeated words or phrases found in the analyzed draft (e.g., ['suddenly', 'Lu Chen felt', 'ambient Qi']).",
            },
          },
          required: ["suggestion", "explanation", "confidence"],
        },
      },
    });

    if (!response || !response.text) {
      throw new Error("No response text returned from the celestial AI model.");
    }

    const resultData = JSON.parse(response.text.trim());
    return res.json({
      success: true,
      data: resultData,
    });
  } catch (error: any) {
    console.error("Gemini API Error in Server Backend:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "An unexpected disturbance in the spiritual channels occurred.",
    });
  }
});

// Vite middleware for development vs static asset delivery for production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Mythic Forge AI] Server running on http://0.0.0.0:${PORT} under mode [${process.env.NODE_ENV || "development"}]`);
  });
}

start();
