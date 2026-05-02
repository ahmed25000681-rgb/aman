import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSecurityArticle(level: string) {
  const prompt = `You are the "Lead Cyber Security Content Architect". Write an extremely detailed, educational, and engaging article in Arabic about a cyber security topic appropriate for "${level}".
  
  Writing Rules:
  - Use clear, simple Arabic that a non-technical person can understand.
  - Use plenty of Emojis (🛡️, 💻, 🔍, ⚡).
  - Use real-world analogies (e.g., comparing a Firewall to a security guard).
  - Keep technical terms in English between brackets next to Arabic (e.g., التشفير [Encryption]).
  - Format using Markdown (Headings, Bullet points, Bold text).
  
  Every article must include:
  1. Title.
  2. Analogy for beginners.
  3. Deep technical explanation.
  4. Practical scenario.
  5. Strong Academic Warning at the end.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "عذراً، لم نتمكن من توليد المقال حالياً.";
  } catch (error) {
    console.error("Error generating article:", error);
    return "حدث خطأ أثناء محاولة جلب المعلومات. يرجى المحاولة لاحقاً.";
  }
}
