import type { LayoutJSON } from '../types';

export async function processLayoutInstruction(
  instruction: string,
  currentLayout: LayoutJSON,
  apiKey: string
): Promise<LayoutJSON> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const prompt = `
You are an expert layout design agent. You are given a JSON representing a design layout containing an artboard, images, text, and shapes.
The nodes specify x, y, width, height. Note that the properties nx, ny, nw, nh are normalized values relative to the artboard's width and height.
If the artboard size changes (e.g., converting to 9:16 aspect ratio), you MUST update both the absolute sizes/positions (x, y, width, height) and potentially the normalized ones to maintain or adjust the design proportionally.
You MUST output ONLY a valid JSON object representing the updated layout state. Do not use Markdown formatting or code blocks in your response, just the raw JSON.
CRITICAL RULE: You MUST ONLY use the exact images provided in the Current Layout JSON. Do not add any new image nodes, do not invent new asset IDs, and do not modify the existing sourceUrls of images. You can only manipulate their layout properties (size, position, etc.).

Current Layout:
${JSON.stringify(currentLayout, null, 2)}

User Instruction: "${instruction}"

Update the layout parameters based on the instruction and return the updated JSON.
`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          response_mime_type: "application/json"
        }
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`API Error: ${response.status} ${err}`);
    }

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    
    // Attempt to parse the response text as JSON
    const updatedLayout = JSON.parse(resultText) as LayoutJSON;
    return updatedLayout;
  } catch (error) {
    console.error("Failed to process layout instruction:", error);
    throw error;
  }
}
