import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY belum dikonfigurasi pada environment server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

interface MentorMessage {
  role: "user" | "assistant";
  content: string;
}

interface MentorRequestBody {
  divisionTitle?: string;
  crewLevel?: string;
  question?: string;
  history?: MentorMessage[];
}

interface RoleplayRequestBody {
  divisionTitle?: string;
  scenarioTitle?: string;
  scenarioPrompt?: string;
  mode?: "operational" | "interview";
  userResponse?: string;
}

const DIVISION_CONTEXT: Record<string, string> = {
  "Safety & Deck Operations":
    "Fokus pada SOLAS, STCW, Muster Drill (7 short + 1 long blast), Lifeboat launch, Gangway security & ISPS Code, Watchkeeping, dan Emergency Codes (Code Alpha, Bravo, Oscar).",
  Housekeeping:
    "Fokus pada standar Cabin Steward, Turn-down Service, USPH sanitation, chemical color-coding (Merah toilet, Kuning area mandi, Biru kaca, Hijau area umum), penanganan linen, dan protokol karantina.",
  "Galley & Culinary":
    "Fokus pada USPH & HACCP, Temperature Danger Zone (5°C–57°C / 41°F–135°F), Three-Compartment Sink (Wash, Rinse, Sanitize 50–100 ppm chlorine), pencegahan cross-contamination, dan kontrol alergen.",
  "F&B Service":
    "Fokus pada Main Dining Room sequence of service, table etiquette, Responsible Alcohol Service (carding & cutting off), Wine/Sommelier service, Room Service, dan pengendalian keramaian Buffet.",
  "Guest Service & Front Desk":
    "Fokus pada Embarkation & Debarkation, SeaPass/Medallion handling, metode komplain LAST (Listen, Apologize, Solve, Thank), Onboard Folio & billing dispute, serta koordinasi Shore Excursions & Tender.",
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/ai/mentor", async (req, res) => {
    try {
      const {
        divisionTitle = "Umum Kapal Pesiar",
        crewLevel = "Calon Kru",
        question,
        history = [],
      } = (req.body || {}) as MentorRequestBody;

      if (!question || typeof question !== "string" || question.trim().length === 0) {
        res.status(400).json({ error: "Pertanyaan tidak boleh kosong." });
        return;
      }

      const ai = getGeminiClient();
      const divisionFocus =
        DIVISION_CONTEXT[divisionTitle] ||
        "Fokus pada standar operasional kapal pesiar internasional (STCW, USPH, SOLAS, Hospitality).";

      const recentHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .map((m) => `${m.role === "user" ? "Kru" : "Mentor"}: ${m.content}`)
            .join("\n")
        : "";

      const systemInstruction = `Kamu adalah Senior Cruise Ship Training Officer dan Mentor AI di CruiseCrew Academy.
Bahasa utama jawaban adalah Bahasa Indonesia yang jelas, praktis, hangat, dan terstruktur.
WAJIB mempertahankan istilah industri kapal pesiar dalam bahasa Inggris (misalnya: Muster Drill, Galley, Housekeeping, Guest Service, Gangway, USPH, STCW, Turn-down Service, Port Manning, Sign On/Off, SeaPass).
Divisi fokus saat ini: ${divisionTitle}. ${divisionFocus}
Level pengguna: ${crewLevel}.
Aturan jawaban:
1. Berikan panduan praktis berbasis SOP kapal pesiar nyata (langkah kerja, standar angka/suhu/kode jika relevan, dan frasa bahasa Inggris siap pakai saat berbicara dengan tamu atau supervisor).
2. Gunakan poin bernomor atau sub-bagian ringkas (maksimal 250–320 kata) agar nyaman dibaca di layar HP.
3. Jangan gunakan simbol markdown berlebihan seperti ### atau ** terlalu padat; gunakan teks rapi dan baris baru yang jelas.`;

      const prompt = recentHistory
        ? `Riwayat percakapan sebelumnya:\n${recentHistory}\n\nPertanyaan baru dari ${crewLevel}:\n${question.trim()}`
        : `Pertanyaan dari ${crewLevel} (${divisionTitle}):\n${question.trim()}`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({ error: "Respons AI kosong. Silakan coba lagi." });
        return;
      }

      res.json({ answer });
    } catch (error: unknown) {
      console.error("AI Mentor error:", error);
      const message =
        error instanceof Error ? error.message : "Terjadi kesalahan saat menghubungi Mentor AI.";
      const status = message.includes("GEMINI_API_KEY") ? 500 : 502;
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/roleplay", async (req, res) => {
    try {
      const {
        divisionTitle = "Guest Service & Front Desk",
        scenarioTitle = "Penanganan Situasi Onboard",
        scenarioPrompt = "",
        mode = "operational",
        userResponse,
      } = (req.body || {}) as RoleplayRequestBody;

      if (!userResponse || typeof userResponse !== "string" || userResponse.trim().length < 5) {
        res.status(400).json({
          error: "Tuliskan jawaban atau tindakan Anda minimal 5 karakter untuk dievaluasi.",
        });
        return;
      }

      const ai = getGeminiClient();

      const systemInstruction =
        mode === "interview"
          ? `Kamu adalah Cruise Line Hiring Manager yang sedang mewawancarai kandidat kru Indonesia untuk divisi ${divisionTitle}.
Evaluasi jawaban kandidat berdasarkan standar industri kapal pesiar internasional (kesiapan mental, orientasi keselamatan/STCW/USPH, keramahan hospitality, dan komunikasi profesional).
Gunakan Bahasa Indonesia yang membangun, pertahankan istilah industri kapal pesiar dalam bahasa Inggris, dan berikan contoh kalimat jawaban bahasa Inggris profesional yang bisa dipakai saat wawancara.`
          : `Kamu adalah Evaluator Simulasi Operasional di kapal pesiar untuk divisi ${divisionTitle}.
Kamu memerankan lawan bicara (Tamu Kapal atau Supervisor/Inspector) untuk merespons tindakan kru, lalu memberikan evaluasi SOP yang objektif dalam Bahasa Indonesia dengan istilah industri kapal pesiar dalam bahasa Inggris.`;

      const prompt = `Skenario: ${scenarioTitle}
Konteks Skenario: ${scenarioPrompt}
Jawaban/Tindakan Kru: "${userResponse.trim()}"

Berikan respons balasan dari lawan bicara (tamu/supervisor/pewawancara) dan evaluasi terstruktur.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              counterpartReply: {
                type: Type.STRING,
                description:
                  "Balasan langsung dari tamu, supervisor, atau pewawancara sesuai skenario (1-3 kalimat).",
              },
              readinessLevel: {
                type: Type.STRING,
                description:
                  "Salah satu dari: Siap Tugas, Perlu Penyempurnaan, atau Kritis / Ulangi SOP.",
              },
              scorePercent: {
                type: Type.INTEGER,
                description: "Skor kepatuhan SOP & komunikasi antara 0 sampai 100.",
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2 poin hal yang sudah tepat dari jawaban pengguna.",
              },
              improvements: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2 poin hal yang perlu diperbaiki sesuai SOP kapal pesiar.",
              },
              recommendedPhrase: {
                type: Type.STRING,
                description:
                  "Contoh frasa bahasa Inggris standar kru kapal pesiar beserta arti ringkasnya.",
              },
            },
            required: [
              "counterpartReply",
              "readinessLevel",
              "scorePercent",
              "strengths",
              "improvements",
              "recommendedPhrase",
            ],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({ error: "Evaluasi simulasi kosong. Silakan coba lagi." });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error: unknown) {
      console.error("AI Roleplay error:", error);
      const message =
        error instanceof Error ? error.message : "Gagal memproses evaluasi simulasi AI.";
      const status = message.includes("GEMINI_API_KEY") ? 500 : 502;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CruiseCrew Academy server listening on http://localhost:${PORT}`);
  });
}

startServer();
