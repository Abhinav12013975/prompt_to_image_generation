// routes/enhanceText.js
import express from "express";
import { enhanceText } from "../utils/enhanceMethod.js"; 

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Enter prompt" });

    const enhancedPrompt = await enhanceText(prompt);
    res.json({ enhancedPrompt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "enhancement falied" });
  }
});

export default router;
