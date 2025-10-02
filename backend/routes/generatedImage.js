import express from "express";
import { createImage } from "../utils/createImage.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    const imageUrl = await createImage(prompt);
    res.json({ imageUrl });

  } catch (err) {
    console.error("Error generating image:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
