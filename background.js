chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    console.log("1. MESSAGE RECEIVED:", request);

    if (request.type !== "ollama") return;

    (async () => {
        try {

            console.log("2. SENDING TO EXPRESS:", request.message);

            const res = await fetch("http://localhost:3000/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messages: [
                        {
                            role: "user",
                            content: request.message
                        }
                    ]
                })
            });

            console.log("3. HTTP STATUS:", res.status);

            const data = await res.json();

            console.log("4. RESPONSE DATA:", data);

            // ✅ IMPORTANT FIX HERE
            sendResponse({
                success: true,
                reply: data.reply || "[No response]"
            });

        } catch (err) {

            console.error("5. FETCH ERROR:", err);

            sendResponse({
                success: false,
                error: err.message
            });
        }
    })();

    return true;
});