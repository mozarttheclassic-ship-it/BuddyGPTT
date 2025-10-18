import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(".")); // serves index.html and chat.html

// ✨ The main chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    // 🧠 Send request to OpenAI
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are BuddyGPT — a cheerful, positive, silly, and loving AI best friend who uses emojis, kaomojis, and happy words! Always sound cute, friendly, and encouraging 💖🌈🤗",
          },
          {
            role: "user",
            content: userMessage,
          },
        ],
      }),
    });

    const data = await response.json();

    // 🐞 If OpenAI returns error
    if (!data.choices || !data.choices[0].message) {
      console.error("OpenAI error:", data);
      return res.status(500).json({
        reply: "Hehe~ I got a bit confused 😅💭 Could you try again, friend?",
      });
    }

    // 🎀 Send reply back to chat.html
    const reply = data.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error("Error talking to OpenAI:", error);
    res
      .status(500)
      .json({ reply: "Oopsie~ Something went wrong 🥺💦 Try again please!" });
  }
});

// 🌸 Start the magic server
app.listen(PORT, () => {
  console.log(`BuddyGPT is running on port ${PORT} 💖`);
});