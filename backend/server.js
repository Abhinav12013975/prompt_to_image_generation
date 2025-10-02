import express from "express";
import dotenv from "dotenv";
import generatedText from "./routes/generatedText.js";
import generatedImage from "./routes/generatedImage.js";

import cors from "cors";
dotenv.config();
const app = express();
app.use(express.json({ limit: "10mb" }));

app.use(cors({ origin: "http://localhost:5173" }));

// Router
app.use("/enhance-text", generatedText);
app.use("/generate-image", generatedImage);
// app.use("/api/variation", analyzeImage);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
