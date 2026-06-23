import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API client
// Note: In a production app, the API key should be handled securely on the backend.
// For this frontend-only milestone, we use the Vite env variable.
console.log('DEBUG: import.meta.env', import.meta.env);
console.log('DEBUG: VITE_GEMINI_API_KEY raw:', import.meta.env.VITE_GEMINI_API_KEY);

const apiKey = import.meta.env.VITE_GEMINI_API_KEY ? import.meta.env.VITE_GEMINI_API_KEY.trim() : undefined;

console.log('DEBUG: VITE_GEMINI_API_KEY trimmed length:', apiKey?.length);

let genAI = null;
if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
}

/**
 * Analyzes an image of a civic issue using Gemini and returns a structured JSON report.
 * 
 * @param {string} base64Data - The base64 encoded image data (without the data:image prefix)
 * @param {string} mimeType - The mime type of the image (e.g., 'image/jpeg')
 * @returns {Promise<Object>} - The parsed JSON result
 */
export async function analyzeIssueImage(base64Data, mimeType) {
  if (!genAI) {
    throw new Error('Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file.');
  }

  try {
    // We use gemini-2.5-flash as it is fast and supports multimodal input
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `
      You are an expert civic infrastructure analyst AI.
      Analyze the provided image of a civic issue (like a pothole, garbage, broken streetlight, water leak, etc.).
      
      Generate a professional assessment formatted strictly as a JSON object with the following exact keys:
      - "category": A short, descriptive category (e.g., "Roadway Damage — Pothole", "Waste Management — Overflow").
      - "severity": Must be exactly one of: "Low", "Medium", "High", or "Critical".
      - "confidence": An integer between 0 and 100 representing your confidence in this assessment.
      - "impact": A short description of the estimated impact (e.g., "Traffic Safety Risk", "Environmental & Public Health Risk").
      - "recommendation": A 2-3 sentence professional recommendation on how city workers should resolve it.
      - "summary": A detailed, professional 3-4 sentence report summarizing the detection, risk, and priority.

      Return ONLY valid JSON. Do not use markdown formatting blocks like \`\`\`json.
    `;

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const responseText = result.response.text();
    
    // Clean up potential markdown formatting if the model still includes it
    let cleanJson = responseText.trim();
    if (cleanJson.startsWith('```json')) {
      cleanJson = cleanJson.replace(/```json/g, '').replace(/```/g, '').trim();
    } else if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.replace(/```/g, '').trim();
    }

    const parsedData = JSON.parse(cleanJson);

    // Validate expected keys to prevent UI breaks
    const expectedKeys = ['category', 'severity', 'confidence', 'impact', 'recommendation', 'summary'];
    for (const key of expectedKeys) {
      if (!(key in parsedData)) {
        parsedData[key] = 'Data unavailable'; // Fallback
      }
    }

    return parsedData;

  } catch (error) {
    console.error('Gemini Analysis Error:', error);
    throw new Error('Failed to analyze image: ' + error.message);
  }
}
