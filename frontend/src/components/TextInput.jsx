import React, { useState } from 'react';
import '../css/Text.css';

function TextInput() {
  const [textPrompt, setTextPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);

  const handleChange = (e) => setTextPrompt(e.target.value);

  const generatePrompt = async () => {
    try {
      const response = await fetch("http://localhost:5000/enhance-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: textPrompt }),
      });
      const data = await response.json();
      setEnhancedPrompt(data.enhancedPrompt);
    } catch (error) {
      console.error("Error generating prompt:", error);
    }
  };

  const approve = async () => {
    try {
      const response = await fetch("http://localhost:5000/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: enhancedPrompt }),
      });
      const data = await response.json();
      setGeneratedImage(data.imageUrl);
    } catch (error) {
      console.error("Error generating image:", error);
    }
  };

  return (
    <div id="textInputContainer">
      <h2 id="title">Text to Image Generator</h2>

      <input
        id="textPromptInput"
        className="textInputField"
        type="text"
        value={textPrompt}
        onChange={handleChange}
        placeholder="Enter your prompt..."
        required
      />
      <button id="enhanceBtn" className="primaryBtn" onClick={generatePrompt}>
        Enhance Prompt
      </button>

      {enhancedPrompt && (
        <div id="enhancedPromptContainer" className="enhancedPromptBox">
          <p id="enhancedText">{enhancedPrompt}</p>
          <button id="approveBtn" className="primaryBtn" onClick={approve}>
            Approve
          </button>
        </div>
      )}

      {generatedImage && (
        <div id="imageContainer">
          <h3>Generated Image:</h3>
          <img id="generatedImage" src={generatedImage} alt="Generated"/>
        </div>
      )}
    </div>
  );
}

export default TextInput;
