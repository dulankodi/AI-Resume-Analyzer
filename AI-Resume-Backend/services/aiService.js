// services/aiService.js
import { GoogleGenAI } from '@google/genai';

export const analyzeResumeWithAI = async (resumeText, jobDescription) => {
  
  // 1. Fetch the key directly inside the function execution scope
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Backend validation failed: GEMINI_API_KEY is undefined in process.env");
  }

  // Debug log to confirm it's loaded (Will show something like: AIzaSy... [Length: 51])
  console.log(`🔑 Instantiating Gemini client with Key: ${apiKey.substring(0, 6)}... [Length: ${apiKey.length}]`);

  // 2. Instantiate the client by passing the key string directly as the parameter
  const ai = new GoogleGenAI({ apiKey: apiKey });

  const prompt = `
    You are an expert technical recruiter and career coach.
    Analyze the following resume text against the provided job description.
    
    Resume:
    """${resumeText}"""
    
    Job Description:
    """${jobDescription}"""
  `;

  // 3. Fire the generation script
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          strengths: { type: 'ARRAY', items: { type: 'STRING' } },
          weaknesses: { type: 'ARRAY', items: { type: 'STRING' } },
          missingSkills: { type: 'ARRAY', items: { type: 'STRING' } },
          score: { type: 'INTEGER' }
        },
        required: ["strengths", "weaknesses", "missingSkills", "score"]
      }
    }
  });

  return JSON.parse(response.text);
};