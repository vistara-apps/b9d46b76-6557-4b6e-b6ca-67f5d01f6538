import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.NEXT_PUBLIC_OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function analyzeSymptoms(petSpecies: string, symptoms: string, petAge: number): Promise<{
  assessment: string;
  severity: 'low' | 'medium' | 'high';
  recommendations: string[];
  needsVet: boolean;
}> {
  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are a veterinary AI assistant. Analyze pet symptoms and provide triage advice. Always be cautious and recommend veterinary care when in doubt. Respond with a JSON object containing:
          - assessment: Brief assessment of the symptoms
          - severity: "low", "medium", or "high"
          - recommendations: Array of specific care recommendations
          - needsVet: Boolean indicating if veterinary attention is needed`
        },
        {
          role: 'user',
          content: `Pet: ${petSpecies}, Age: ${petAge} years, Symptoms: ${symptoms}`
        }
      ],
      temperature: 0.3,
      max_tokens: 500
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from AI');

    try {
      return JSON.parse(response);
    } catch {
      // Fallback if JSON parsing fails
      return {
        assessment: response.slice(0, 200),
        severity: 'medium',
        recommendations: ['Monitor closely', 'Consider consulting a veterinarian'],
        needsVet: true
      };
    }
  } catch (error) {
    console.error('AI analysis failed:', error);
    return {
      assessment: 'Unable to analyze symptoms at this time. Please consult a veterinarian for proper evaluation.',
      severity: 'medium',
      recommendations: ['Consult a veterinarian', 'Monitor pet closely'],
      needsVet: true
    };
  }
}
