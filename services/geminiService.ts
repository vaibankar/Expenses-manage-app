import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

// Helper function to get the API key from runtime config (K8s) or build time env (Local)
const getApiKey = (): string => {
  // Check for runtime config injected by docker-entrypoint.sh
  if (typeof window !== 'undefined' && (window as any)._env_ && (window as any)._env_.API_KEY) {
    return (window as any)._env_.API_KEY;
  }
  // Fallback to build-time env var
  return process.env.API_KEY || '';
};

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: getApiKey() });

export const getFinancialInsights = async (transactions: Transaction[]): Promise<string> => {
  if (!transactions || transactions.length === 0) {
    return "No transactions available to analyze. Add some income and expenses to get started!";
  }

  // Prepare data for the prompt
  // We limit the number of transactions to avoid hitting token limits for large datasets
  // or simply summarize locally before sending if dataset is huge. 
  // For this demo, we send the last 50 transactions.
  const recentTransactions = transactions.slice(0, 50).map(t => 
    `- ${t.date}: ${t.type} of $${t.amount} for ${t.description} (${t.category})`
  ).join('\n');

  const prompt = `
    Analyze the following financial transactions and provide a brief, actionable summary (max 3 sentences) and one specific tip for saving money or optimizing spending.
    Address the user directly and be encouraging.
    
    Transactions:
    ${recentTransactions}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful and concise financial advisor.",
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster simple responses
      }
    });

    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Unable to connect to your AI financial advisor. Please try again later.";
  }
};