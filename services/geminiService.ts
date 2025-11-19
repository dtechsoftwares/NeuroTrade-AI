import { GoogleGenAI, Type } from "@google/genai";
import { Signal } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketAnalysis = async (symbol: string, currentPrice: number): Promise<Partial<Signal> | null> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key provided for Gemini");
    return null;
  }

  // Simulate technical data to feed the AI for a "grounded" hallucination/prediction
  const simulatedRsi = Math.floor(Math.random() * 100);
  const simulatedMacd = Math.random() > 0.5 ? "Bullish" : "Bearish";
  
  const prompt = `
    Act as a senior cryptocurrency trading analyst. 
    Analyze the following market context for ${symbol}/USDT.
    Current Price: $${currentPrice}
    Technical Indicators (Simulated for context):
    - RSI (14): ${simulatedRsi}
    - MACD: ${simulatedMacd}
    - Recent Volatility: High
    
    Provide a trading signal (BUY, SELL, or HOLD), a confidence score (0-100), specific Stop Loss and Take Profit targets, and a brief strategic reasoning.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING, enum: ["BUY", "SELL", "HOLD"] },
            confidence: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            stopLoss: { type: Type.NUMBER },
            takeProfit: { type: Type.NUMBER },
            indicators: {
              type: Type.OBJECT,
              properties: {
                rsi: { type: Type.NUMBER },
                macd: { type: Type.STRING },
                sentiment: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return {
        ...data,
        pair: `${symbol}/USDT`,
        timestamp: new Date().toISOString(),
        price: currentPrice
      };
    }
    return null;
  } catch (error) {
    console.error("Gemini Analysis Failed", error);
    return null;
  }
};