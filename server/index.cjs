const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

dotenv.config();

const app = express();

const PORT = 5000;

// ------------------------------------------
// Middleware
// ------------------------------------------

app.use(cors());

app.use(express.json());


// ------------------------------------------
// Gemini AI
// ------------------------------------------

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ------------------------------------------
// Health Check
// ------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SkillPay AI backend is running",
  });
});


// ------------------------------------------
// MARKETING STRATEGY API
// ------------------------------------------

app.post("/api/marketing/strategy", async (req, res) => {
  try {

    // Get information sent from React
    const {
      product,
      audience,
      goal,
      description,
    } = req.body;


    // ------------------------------------------
    // Validate user input
    // ------------------------------------------

    if (!product || !audience || !goal || !description) {

      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });

    }


    // ------------------------------------------
    // Create AI prompt
    // ------------------------------------------

    const prompt = `
You are an expert startup marketing strategist.

Create a practical and detailed marketing strategy for the following product.

PRODUCT:
${product}

TARGET AUDIENCE:
${audience}

MARKETING GOAL:
${goal}

PRODUCT DESCRIPTION:
${description}

Create the strategy using this structure:

1. Product Positioning

Explain how the product should be positioned in the market.

2. Target Audience

Identify the ideal users and their needs.

3. Unique Value Proposition

Create a strong value proposition.

4. Marketing Channels

Recommend the most effective marketing channels.

5. Campaign Ideas

Give practical marketing campaign ideas.

6. Social Media Strategy

Suggest social media platforms, content types and posting ideas.

7. Content Ideas

Give useful content ideas that can attract users.

8. 30-Day Action Plan

Create a practical week-by-week marketing plan.

9. Key Metrics

Explain which metrics should be tracked.

Make the recommendations realistic, specific and actionable.
Do not give generic advice.
`;

    
    // ------------------------------------------
    // Send request to Gemini
    // ------------------------------------------

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });


    // ------------------------------------------
    // Get AI response
    // ------------------------------------------

    const strategy = response.text;


    // ------------------------------------------
    // Send result back to React
    // ------------------------------------------

    res.json({
      success: true,
      strategy: strategy,
    });

  } catch (error) {

    console.error("Gemini API Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate marketing strategy.",
    });

  }
});


// ------------------------------------------
// Start server
// ------------------------------------------

app.listen(PORT, () => {

  console.log(
    `SkillPay AI backend running on http://localhost:${PORT}`
  );

});