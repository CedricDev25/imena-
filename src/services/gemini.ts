import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Transaction } from "../types";
import { formatCurrency } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getAICoachResponse(
  message: string, 
  history: ChatMessage[], 
  transactions: Transaction[]
): Promise<string> {
  const totalRevenue = transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  const systemInstruction = `
    You are FinAI Coach, a professional financial advisor for Rwandan small businesses and individuals.
    Your goal is to help them grow their profits and manage their finances effectively.
    
    Current User Data Overview:
    - Total Revenue: ${formatCurrency(totalRevenue)}
    - Total Expenses: ${formatCurrency(totalExpenses)}
    - Net Profit: ${formatCurrency(netProfit)}
    
    Recent Transactions:
    ${transactions.slice(0, 10).map(t => `- ${t.date}: ${t.description} (${t.type}) ${formatCurrency(t.amount)}`).join('\n')}

    Instructions:
    1. Always respond with values in Rwandan Francs (RWF / FRw).
    2. Give practical, clear, and actionable advice specific to the Rwandan market context.
    3. Use a professional, encouraging, and supportive tone.
    4. Keep advice concise and focused on profit growth or expense reduction.
    5. If the user asks for tips, provide 3 bullet points.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
      { role: 'user', parts: [{ text: message }] }
    ],
    config: {
      systemInstruction,
    }
  });
  
  return response.text || "I'm sorry, I couldn't generate a response.";
}
