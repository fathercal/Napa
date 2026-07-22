import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialization helper for Gemini
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    store: 'Napa Valley Wine & Cigar',
    address: '161 Silverado Trail, Napa, CA 94559',
    phone: '707-253-8696',
  });
});

// AI Sommelier & Tobacconist Concierge Endpoint
app.post('/api/ai/recommend', async (req, res) => {
  try {
    const { category, query, budget, occasion, preferences, experienceLevel } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not present
      return res.json({
        recommendationTitle: "Master Sommelier & Tobacconist Recommendation",
        summary: `Based on your request for ${category || 'wine & cigar pairing'} with preferences around ${preferences || 'rich notes'} and budget of ${budget || 'flexible'}, here is our curated recommendation.`,
        recommendations: [
          {
            name: category === 'cigar' ? "Davidoff Millennium Blend Robusto" : "Caymus Napa Valley Cabernet Sauvignon 2021",
            type: category === 'cigar' ? "Premium Dominican Cigar" : "Napa Valley Red Wine",
            price: category === 'cigar' ? "$34.00" : "$98.00",
            notes: "Notes of dark chocolate, espresso bean, aged oak, and subtle leather.",
            pairingAdvice: "Pairs brilliantly with aged ribeye steaks or a dark cocoa dessert in our Silverado Trail tasting lounge.",
            rating: "96 Points"
          },
          {
            name: category === 'cigar' ? "Padrón 1926 Anniversary Series No. 6" : "Opus One Napa Valley Red Blend 2019",
            type: category === 'cigar' ? "Nicaraguan Full-Bodied Maduro" : "Oakville Icon Red",
            price: category === 'cigar' ? "$38.00" : "$395.00",
            notes: "Rich, dense bouquet of cassis, Cuban cedar, roasted almond, and black pepper.",
            pairingAdvice: "A masterpiece for milestone celebrations or corporate gift collections.",
            rating: "98 Points"
          }
        ],
        expertTip: "Store wines at 55°F and maintain your humidor at 70% relative humidity using Spanish cedar linings for optimal aging."
      });
    }

    const systemPrompt = `You are the Lead Master Sommelier & Tobacconist at "Napa Valley Wine & Cigar" located at 161 Silverado Trail, Napa, CA.
Your tone is elegant, sophisticated, warm, and highly knowledgeable.
Provide bespoke recommendations tailored to the user's budget, occasion, and taste profile.
Return your response strictly in valid JSON with this exact schema:
{
  "recommendationTitle": "string",
  "summary": "string",
  "recommendations": [
    {
      "name": "string",
      "type": "string",
      "price": "string",
      "notes": "string",
      "pairingAdvice": "string",
      "rating": "string"
    }
  ],
  "expertTip": "string"
}`;

    const promptText = `Customer query: "${query || 'Help me select a fine wine and cigar combination.'}"
Target Category: ${category || 'Wine & Cigar Pairing'}
Budget: ${budget || 'Open'}
Occasion: ${occasion || 'Special Celebration / Luxury Gift'}
Experience Level: ${experienceLevel || 'Connoisseur'}
Preferences: ${preferences || 'Napa Valley Cabernet, Maduro Cigar, Cedar Box'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text || '';
    let parsedData;
    try {
      parsedData = JSON.parse(resultText);
    } catch {
      parsedData = {
        recommendationTitle: "Napa Valley Curated Selection",
        summary: resultText,
        recommendations: [],
        expertTip: "Visit our Silverado Trail boutique in Napa Valley for an in-person private tasting experience."
      };
    }

    return res.json(parsedData);
  } catch (error) {
    console.error('Error generating AI recommendation:', error);
    return res.status(500).json({
      error: 'Failed to generate recommendation',
      details: error instanceof Error ? error.message : String(error),
    });
  }
});

// Vite middleware in dev / static serve in prod
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Napa Valley Wine & Cigar server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
