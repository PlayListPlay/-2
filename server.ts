import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse typical body formats
app.use(express.json());

// Lazy load Gemini API client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not defined. AI suggestions will fall back to rule-based logic.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// API endpoint for AI lunch advisor
app.post("/api/recommend", async (req, res) => {
  try {
    const { preferences, menu, customMessage } = req.body;

    if (!preferences || !menu) {
      return res.status(400).json({ error: "Missing required preferences or menu list." });
    }

    const { maxBudget, dietType, lang } = preferences;
    const isKazakh = lang === "kz";

    // Filter down to available items
    const availableItems = menu.filter((item: any) => item.isAvailable);

    // If Gemini Key is typical mock/missing, or call fails, use a robust rule-based fallback
    const hasRealKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";

    if (!hasRealKey) {
      // Rule-based fallback suggestion
      const selectedIds: string[] = [];
      let currentPrice = 0;

      // Simple heuristic: get a soup, a main, and a drink under budget
      const desserts = availableItems.filter((i: any) => i.category === "bakery");
      const soups = availableItems.filter((i: any) => i.category === "soups");
      const mains = availableItems.filter((i: any) => i.category === "mains");
      const drinks = availableItems.filter((i: any) => i.category === "drinks");
      const salads = availableItems.filter((i: any) => i.category === "salads");

      // Heuristic pick
      let advice = "";
      if (isKazakh) {
        advice = "Міне, сіздің бюджетіңізге арналған тамаша түскі ас жиынтығы! Қоректік құндылығы жоғары және дәмді таңдау. (AI Жүйесі демонстрациялық режимде жұмыс істеп тұр).";
      } else {
        advice = "Вот отличный сбалансированный вариант обеда под ваш бюджет! Вкусно, сытно и полностью сбалансировано. (ИИ работает в демонстрационном режиме).";
      }

      // Try pick main
      let pickedMain = mains.find((m: any) => m.price <= maxBudget * 0.6);
      if (pickedMain) {
        selectedIds.push(pickedMain.id);
        currentPrice += pickedMain.price;
      }

      // Try pick soup
      let pickedSoup = soups.find((s: any) => s.price + currentPrice <= maxBudget);
      if (pickedSoup) {
        selectedIds.push(pickedSoup.id);
        currentPrice += pickedSoup.price;
      }

      // Try pick drink
      let pickedDrink = drinks.find((d: any) => d.price + currentPrice <= maxBudget);
      if (pickedDrink) {
        selectedIds.push(pickedDrink.id);
        currentPrice += pickedDrink.price;
      }

      // Try pick salad if budget left
      let pickedSalad = salads.find((sa: any) => sa.price + currentPrice <= maxBudget);
      if (pickedSalad) {
        selectedIds.push(pickedSalad.id);
        currentPrice += pickedSalad.price;
      }

      return res.json({
        advice,
        suggestedItemIds: selectedIds
      });
    }

    // Call real Gemini API
    const ai = getGeminiClient();

    const systemPrompt = `You are a friendly canteen nutritionist and helpful Kazakh "Askhana" (canteen) expert.
You help customers select the best combination of dishes from the canteen menu.
You MUST strictly recommend only dish IDs that are on the available menu provided.
Never invent dishes that are not on the list.
Ensure the total price of all recommended dishes combined is strictly within the user's budget (maxBudget: ${maxBudget} KZT).
Take into account the user's dietary restriction (dietType) which is "${dietType}":
- "any": General balanced meal.
- "vegetarian": No meat items (avoid dishes with beef, lamb, horsemeat, or chicken).
- "high-protein": Favour mains like Plov, Manty, meat items.
- "low-calorie": Favour soups, salads, and tea without sugar, avoiding high-carb desserts.

Respond strictly in the requested language (lang: "${lang}"). If "kz", respond in elegant Kazakh. If "ru", respond in friendly Russian.
Provide realistic, warm advice. Mention the exact dish names from the menu.

The list of available dishes to pick from:
${JSON.stringify(availableItems, null, 2)}

User specific request or message: "${customMessage || 'suggest a balanced meal'}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Help me assemble a great canteen meal from the menu list according to my preferences.",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: {
              type: Type.STRING,
              description: "Text of nutritional and budgeting advice in the selected language. Frame it with culinary care, saying e.g. 'Bon appetit! / Асыңыз дәмді болсын!'."
            },
            suggestedItemIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Strictly matching IDs of the recommended items from the available menu list."
            }
          },
          required: ["advice", "suggestedItemIds"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } else {
      throw new Error("Empty response from AI model.");
    }

  } catch (error: any) {
    console.error("AI recommendation error:", error);
    res.status(500).json({
      error: "Could not generate recommendation.",
      message: error.message || "Unknown error"
    });
  }
});

// Configure Vite middleware or Static build
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("🚀 Starting in Development Mode (Vite Middleware)");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("📦 Starting in Production Mode (Static Serve)");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Canteen server running at http://0.0.0.0:${PORT}`);
  });
}

setupServer();
