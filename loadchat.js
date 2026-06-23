function loadChat(chatId) {

    window.currentChatId = chatId;

    chrome.storage.local.get(["chats"], (res) => {

        const chat = res.chats?.[chatId];
        if (!chat) return;

        window.chatHistory.innerHTML = "";

        chat.messages.forEach(m => {
            window.chatHistory.innerHTML += `
                <div class="message ${m.role}-message">
                    ${m.content}
                </div>
            `;
        });
    });
}