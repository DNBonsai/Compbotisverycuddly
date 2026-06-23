(() => {

    async function getAIResponse(message) {

        return new Promise((resolve, reject) => {

            chrome.runtime.sendMessage(
                {
                    type: "ollama",
                    message: message
                },
                (response) => {

                    if (!response) {
                        reject("No response received");
                        return;
                    }

                    if (!response.success) {
                        reject(response.error);
                        return;
                    }

                    resolve(response.reply);
                }
            );

        });

    }

    window.chatInput.addEventListener("keydown", async (e) => {

        if (e.key !== "Enter") return;

        e.preventDefault();

        const message = window.chatInput.value.trim();
        if (!message) return;

        window.chatInput.value = "";

        // User message
        window.chatHistory.innerHTML += `
        <div class="message user-message">
            ${message}
        </div>`;

        // ⚠️ STRICT MODE CHECK
        if (window.robotSettings?.strictMode) {

            window.chatHistory.innerHTML += `
            <div class="message bot-message error-message">
                ⚠️ Strict Mode: Active monitoring enabled
            </div>`;
        }

        // Thinking bubble
        window.chatHistory.innerHTML += `
        <div class="message bot-message" id="thinking-bubble">●</div>`;

        window.chatHistory.scrollTop =
            window.chatHistory.scrollHeight;

        // Thinking animation (● loader)
        let dots = 1;

        const thinkingAnimation = setInterval(() => {

            const bubble =
                document.getElementById("thinking-bubble");

            if (!bubble) return;

            bubble.textContent = "●".repeat(dots);

            dots++;

            if (dots > 4) {
                dots = 1;
            }

        }, 300);

        try {

            const reply = await getAIResponse(message);

            // Stop thinking animation
            clearInterval(thinkingAnimation);

            // Remove thinking bubble
            const thinking =
                document.getElementById("thinking-bubble");

            if (thinking) thinking.remove();

            // Create bot bubble
            window.chatHistory.innerHTML += `
            <div class="message bot-message" id="current-bot-message"></div>`;

            const botBubble =
                document.getElementById("current-bot-message");

            // Typewriter effect
            let index = 0;

            const typewriter = setInterval(() => {

                botBubble.textContent += reply[index];
                index++;

                if (index >= reply.length) {
                    clearInterval(typewriter);
                    botBubble.removeAttribute("id");
                    saveMessage("bot", reply);
                }

                window.chatHistory.scrollTop =
                    window.chatHistory.scrollHeight;

            }, 15);

        } catch (error) {

            console.error("AI Error:", error);

            clearInterval(thinkingAnimation);

            const thinking =
                document.getElementById("thinking-bubble");

            if (thinking) thinking.remove();

            window.chatHistory.innerHTML += `
            <div class="message error-message">
                Error: ${error}
            </div>`;
        }

        

    });
    const newChatBtn = document.getElementById("new-chat-btn");
    const deleteChatBtn = document.getElementById("delete-chat-btn");

    if (newChatBtn) {
        newChatBtn.addEventListener("click", () => {
            createNewChat();
        });
    }

    if (deleteChatBtn) {
        deleteChatBtn.addEventListener("click", () => {
            const activeId = window.currentChatId;
            deleteChat(activeId);
        });
    }


})();