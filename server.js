import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const result = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + process.env.MODEL + ":generateContent?key=" + process.env.GEMINI_API_KEY, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ contents: [{ parts:[{ text: prompt }]}] })
    });
    const data = await result.text();
    res.send(data);
  } catch(e){
    res.status(500).send(e.toString());
  }
});

app.listen(3000, () => console.log("Bolt-Custom running on http://localhost:3000"));
