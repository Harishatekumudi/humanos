import { HUMANOS_SYSTEM_PROMPT } from '@/constants/humanos-personality';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

export async function getGeminiResponse(userMessage: string): Promise<string> {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${HUMANOS_SYSTEM_PROMPT}\n\nUser: ${userMessage}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    return (
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "I'm having trouble finding the right words right now."
    );
  } catch (error) {
    console.error(error);
    return "Something interrupted my thoughts. Please try again.";
  }
}