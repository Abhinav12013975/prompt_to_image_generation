import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

export const enhanceText = async (prompt) => {
  // if prompt is contaning only space. This is just for checking prompt value
  if (!prompt || prompt.trim() === "") throw new Error("Prompt is required.");

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173", 
        "X-Title": "MyImageApp"                 
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini", 
        messages: [
          {
            role: "user",
            content: `Enhance this prompt for generating a stunning image: ${prompt}`
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${errorText}`);
    }

    const data = await response.json();

    if (!data.choices || !data.choices[0]?.message?.content) {
      throw new Error("OpenRouter API not returning");
    }

    const enhancedPrompt = data.choices[0].message.content.trim();
    console.log("improved prompt:", enhancedPrompt);
    return enhancedPrompt;

  } catch (error) {
    console.error("Error in text:", error.message);
    throw error;
  }
};

