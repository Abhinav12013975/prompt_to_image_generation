import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();


export const createImage = async (prompt) => {
  if (!prompt || prompt.trim() === "") {
    throw new Error("Prompt is required");
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY_IMAGE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image-preview",
        messages: [{ role: "user", content: prompt }],
        modalities: ["image", "text"]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    // Extracting image using url
    const message = data.choices?.[0]?.message;
    if (!message || !message.images) {
      throw new Error("No images returned from OpenRouter");
    }

  
    return message.images.map(img => img.image_url.url);

  } catch (error) {
    console.error("Error in createImage:", error.message);
    throw error;
  }
};




