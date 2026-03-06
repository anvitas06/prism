import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY!;
const genAI = new GoogleGenerativeAI(apiKey);

// Using the 1.5 Flash model - fast and perfect for code analysis
// 🚨 UPGRADE: We force the API to only speak in JSON.
export const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  generationConfig: {
    responseMimeType: "application/json", 
  }
});

export async function analyzeCode(patch: string) {
  const prompt = `
    You are an expert senior software engineer. 
    Review the following git patch for bugs, security issues, and performance.
    
    IMPORTANT: Provide ONLY a raw JSON response. Use exactly this structure:
    {
      "risk_score": 5,
      "summary": "2-sentence overview",
      "bugs": [{"line": 1, "issue": "description"}],
      "security": [{"issue": "description"}],
      "performance": [{"issue": "description"}]
    }
    
    Code to review:
    ${patch}
  `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // 🚨 UPGRADE: No more regex replace needed! The API guarantees clean JSON.
    return JSON.parse(responseText);
    
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    
    // 🚨 UPGRADE: Return a safe "fallback" object so your route.ts doesn't crash
    return {
      risk_score: 0,
      summary: "AI Review failed or timed out.",
      bugs: [],
      security: [],
      performance: []
    };
  }
}