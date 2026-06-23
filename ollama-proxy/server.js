import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

console.log("SERVER FILE LOADED");

app.get("/", (req, res) => {
    res.send("Ollama proxy is running");
});

app.post("/chat", async (req, res) => {
    try {
         console.log("🔥 CHAT HIT");
         console.log(req.body);
        const userMessages = req.body.messages;

        const ollamaRes = await fetch("http://127.0.0.1:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gemma3:latest",
                stream: false,
                messages: userMessages
            })
        });

       

        const data = await ollamaRes.json();

        console.log("OLLAMA RAW RESPONSE:");
        console.log("START####")
        console.log(JSON.stringify(data, null, 2));
        console.log("END####");

        const reply =
            data?.message?.content ||
            data?.response ||
            (typeof data === "string" ? data : "");

        console.log("EXTRACTED REPLY:", reply);

        if (!reply) {
            console.warn("⚠️ Empty reply received from Ollama");
        }

        res.json({
            reply: reply || "Sorry, I got an empty response."
        });

    } catch (err) {
        console.error("❌ Server error:", err);

        res.status(500).json({
            reply: "Server error: " + err.message
        });
    }
});

app.listen(3000, () => {
    console.log("🚀 Ollama proxy running on http://localhost:3000");
});