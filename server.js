import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());   // ✅ allow frontend calls

// Static Mock Replies
const mockReplies = {
  "Hello": "Hi there 👋! This is a mock AI response.",
  "I am a pilot": "Awesome ✈️! Mock AI says: that's a cool profession.",
  "Act as a Writer": "✍️ Role: Writer\nRefined Prompt → Write a vivid story with strong characters and emotions.",
  "Act as a Developer": "👨‍💻 Role: Developer\nRefined Prompt → Solve a coding problem with clean, optimized code.",
  "Act as a Content Creator": "🎥 Role: Content Creator\nRefined Prompt → Create 3 viral social media post ideas.",
  "Act as an Analyst": "📊 Role: Analyst\nRefined Prompt → Analyze a dataset and give actionable insights.",
  "Writer": "✍️ Writer detected — Always focus on creativity, clarity, and flow.",
  "Developer": "👨‍💻 Developer detected — Prioritize clean, efficient, and secure code.",
  "Content Creator": "🎥 Content Creator detected — Focus on trends, storytelling, and engagement.",
  "Analyst": "📊 Analyst detected — Deliver clear, accurate insights for decision-making."
};

// Mock Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const reply = mockReplies[message] || `You said: "${message}". Mock AI replying...`;

    res.json({ reply });
  } catch (error) {
    console.error("Mock API Error:", error);
    res.status(500).json({ reply: "⚠️ Error generating mock prompt." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Mock server running at http://localhost:${PORT}`)
);
