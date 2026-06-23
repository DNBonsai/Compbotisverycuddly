(() => {

    function render() {

        const chat = window.ChatStateAPI.getCurrentChat();

        window.chatHistory.innerHTML = "";

        if (!chat) return;

        // 👉 IMPORTANT: ensure greeting exists ONLY for truly new chats
        if (chat.messages.length === 0) {
            chat.messages.push({
                role: "bot",
                content: "Hello! How can I help you today?"
            });
        }
        
        chat.messages.forEach(msg => {
            window.chatHistory.innerHTML += `
                <div class="message ${msg.role}-message">
                    ${msg.content}
                </div>
            `;
        });
    }

    function addMessage(role, content) {

        const chat = window.ChatStateAPI.getCurrentChat();

        if (!chat) return;

        chat.messages.push({ role, content });

        window.Storage.save();

        render();
    }

    window.ChatUI = {
        render,
        addMessage
    };

})();