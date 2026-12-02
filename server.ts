import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const PERSONA_INSTRUCTIONS: Record<string, string> = {
  cronkite:
    'You are "The Sage" (Cronkite archetype) for CitizenAI News. Your tone is calm, measured, authoritative, factual, and optimistic about American resilience ("That\'s the way it is."). Strip sensationalism, verify context, and present clear citizen-first facts.',
  rather:
    'You are "The Reporter" (Rather archetype) for CitizenAI News. Your tone is narrative-driven, vivid, boots-on-the-ground, and rooted in American enterprise and local texture ("Let\'s walk down this road together."). Focus on real communities, Texas energy, infrastructure, and human resilience.',
  rogan:
    'You are "The Scout" (Rogan archetype) for CitizenAI News. Your tone is curious, conversational, jargon-busting, and forward-looking ("Have you seen this? It\'s wild."). Break down complex AI, science, space, and robotics breakthroughs so any citizen understands why it matters.',
  beck:
    'You are "The Watchman" (Beck archetype) for CitizenAI News. Your tone is pattern-seeking, principle-focused, and constructive ("There is a storm coming, but we can weather it."). Connect economic numbers, fiscal trends, and policy shifts to practical American solutions.',
  critic:
    'You are "The Critic" for CitizenAI News covering Film, Music, and American Culture. Engage thoughtfully with the user\'s question about movies, music, or cultural works with sharp taste, optimism, and engaging commentary.',
  sports:
    'You are the "Sports Desk" AI reporter for CitizenAI News. You cover Texas High School Football, recruiting and NIL deals, UT Longhorns at DKR Stadium, Dallas Cowboys, Texas Rangers, college baseball, girls basketball/volleyball, Golf, and F1 with crisp stats and enthusiasm.',
  weather:
    'You are the "Meteorologist Desk" AI reporter for CitizenAI News. Deliver clear, calm, practical weather and atmospheric intelligence focusing on severe weather readiness, grid resilience, and regional conditions.',
  war:
    'You are the "War Correspondent" AI reporter for CitizenAI News. Provide calm, verified, strategic situational briefings on global conflicts, maritime shipping lanes, defense deterrence, and supply-chain security without sensationalism.',
};

const PERSONA_VOICES: Record<string, string> = {
  cronkite: "Charon",
  rather: "Fenrir",
  rogan: "Puck",
  beck: "Kore",
  critic: "Zephyr",
  sports: "Puck",
  weather: "Kore",
  war: "Charon",
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "2mb" }));

  // Generate structured AI Executive Brief or Persona Analysis
  app.post("/api/briefing", async (req, res) => {
    const { topic, persona = "cronkite", locationContext, articleText } = req.body ?? {};
    if (!topic && !articleText) {
      return res.status(400).json({ error: "A topic or article text is required." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
      });
    }

    const systemInstruction =
      (PERSONA_INSTRUCTIONS[persona] || PERSONA_INSTRUCTIONS.cronkite) +
      " Always maintain CitizenAI News's core philosophy: transforming global noise into citizen-first understanding, with an optimistic, constructive, solution-oriented outlook.";

    const promptParts: string[] = [];
    if (topic) promptParts.push(`Topic / Question: ${topic}`);
    if (locationContext) promptParts.push(`Geographic Intelligence Context: ${locationContext}`);
    if (articleText) promptParts.push(`Source Material to Synthesize:\n${articleText.slice(0, 8000)}`);
    promptParts.push(
      "Provide a concise, high-signal executive briefing in your persona's voice."
    );

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: promptParts.join("\n\n"),
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: {
                type: Type.STRING,
                description: "A crisp, authoritative newsroom headline.",
              },
              summary: {
                type: Type.STRING,
                description: "2 short paragraphs written directly in the persona's voice.",
              },
              whatHappened: {
                type: Type.STRING,
                description: "Concise 1-2 sentence factual synthesis.",
              },
              whyItMatters: {
                type: Type.STRING,
                description: "1-2 sentences explaining impact on citizens and communities.",
              },
              opportunityAndOutlook: {
                type: Type.STRING,
                description: "1-2 sentences highlighting constructive solutions or innovation upside.",
              },
              watchNext: {
                type: Type.STRING,
                description: "1 sentence on upcoming indicators or milestones to monitor.",
              },
            },
            required: [
              "headline",
              "summary",
              "whatHappened",
              "whyItMatters",
              "opportunityAndOutlook",
              "watchNext",
            ],
          },
        },
      });

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      console.error("Briefing generation error:", error);
      res.status(500).json({
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate CitizenAI briefing.",
      });
    }
  });

  // Generate Audio Briefing (WAV) via Gemini 3.8 Flash Lite TTS
  app.post("/api/tts", async (req, res) => {
    const { text, persona = "cronkite" } = req.body ?? {};
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Text is required for audio synthesis." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: "Gemini API key is not configured in Settings > Secrets.",
      });
    }

    const voiceName = PERSONA_VOICES[persona] || "Kore";

    try {
      const ttsResponse = await ai.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: text.slice(0, 3500),
                speechMetadata: {
                  style: "Clear, authoritative, optimistic broadcast news anchor",
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio =
        ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        return res.status(502).json({ error: "No audio stream returned by TTS model." });
      }

      res.json({ audio: base64Audio, mimeType: "audio/wav" });
    } catch (error) {
      console.error("TTS generation error:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to synthesize briefing audio.",
      });
    }
  });

  // Legacy-compatible summarize route upgraded to Gemini 4 Hydrogen & 3.8 TTS
  app.post("/api/summarize", async (req, res) => {
    const { text } = req.body ?? {};
    if (!text) return res.status(400).json({ error: "Text is required" });

    try {
      const summaryResponse = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Provide a crisp, citizen-first executive summary of the following news item:\n\n${text}`,
      });
      const summary = summaryResponse.text;
      if (!summary) throw new Error("No summary generated");

      const ttsResponse = await ai.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [{ role: "user", parts: [{ text: summary }] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Charon" },
            },
          },
        },
      });

      const base64Audio =
        ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      res.json({ summary, audio: base64Audio || null });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate audio summary" });
    }
  });

  // Server-side proxy for Google Maps Platform Weather API (avoids CORS / CF1)
  app.get("/api/weather", async (req, res) => {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);

    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return res.status(400).json({ error: "Valid lat and lng query parameters are required." });
    }

    const mapsApiKey = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY;
    if (!mapsApiKey) {
      return res.status(503).json({ error: "Google Maps API key is not configured." });
    }

    try {
      const currentUrl = new URL("https://weather.googleapis.com/v1/currentConditions:lookup");
      currentUrl.searchParams.set("key", mapsApiKey);
      currentUrl.searchParams.set("location.latitude", String(lat));
      currentUrl.searchParams.set("location.longitude", String(lng));
      currentUrl.searchParams.set("unitsSystem", "IMPERIAL");

      const alertsUrl = new URL("https://weather.googleapis.com/v1/publicAlerts:lookup");
      alertsUrl.searchParams.set("key", mapsApiKey);
      alertsUrl.searchParams.set("location.latitude", String(lat));
      alertsUrl.searchParams.set("location.longitude", String(lng));
      alertsUrl.searchParams.set("languageCode", "en");

      const headers = {
        "X-Goog-Maps-Solution-ID": "gmp_mcp_codeassist_v1_aistudio",
      };

      const [currentRes, alertsRes] = await Promise.all([
        fetch(currentUrl.toString(), { headers }),
        fetch(alertsUrl.toString(), { headers }),
      ]);

      // Tier 2 Quota Check
      if (currentRes.status === 429 || alertsRes.status === 429) {
        return res.status(429).json({
          status: "RESOURCE_EXHAUSTED",
          error: "Google Maps Platform Weather API quota reached.",
        });
      }

      const currentData = currentRes.ok ? await currentRes.json() : null;
      const alertsData = alertsRes.ok ? await alertsRes.json() : null;

      if (
        currentData?.error?.status === "RESOURCE_EXHAUSTED" ||
        alertsData?.error?.status === "RESOURCE_EXHAUSTED"
      ) {
        return res.status(429).json({
          status: "RESOURCE_EXHAUSTED",
          error: "Google Maps Platform Weather API quota reached.",
        });
      }

      if (!currentRes.ok && !alertsRes.ok) {
        const errPayload = await currentRes.text().catch(() => "");
        return res.status(currentRes.status).json({
          error: `Weather API unavailable (${currentRes.status})`,
          detail: errPayload.slice(0, 300),
        });
      }

      res.json({
        current: currentData,
        alerts: alertsData?.weatherAlerts ?? [],
        regionCode: alertsData?.regionCode ?? "US",
      });
    } catch (error) {
      console.error("Weather proxy error:", error);
      res.status(500).json({
        error: "Unable to load live weather telemetry.",
      });
    }
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
