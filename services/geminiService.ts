import { GoogleGenAI } from "@google/genai";
import { LoanParams, EMIBreakdown } from "../types";
import { formatCurrency } from "../utils/calculations";

export const getFinancialAdvice = async (params: LoanParams, results: EMIBreakdown): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Please configure your API Key to get AI insights.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Acting as a financial expert, provide a single, punchy, helpful tip (max 2 sentences) for a user taking a ${params.type}.
    
    Details:
    - Principal: ${formatCurrency(params.amount)}
    - Interest Rate: ${params.rate}%
    - Tenure: ${params.tenureYears} years
    - Monthly EMI: ${formatCurrency(results.monthlyEMI)}
    - Total Interest Payable: ${formatCurrency(results.totalInterest)}
    
    The advice should focus on whether this looks like a healthy loan or if they should consider adjusting tenure/amount to save interest.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not generate advice at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI service is temporarily unavailable.";
  }
};