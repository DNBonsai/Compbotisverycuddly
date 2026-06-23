function createNewChat() {
    const id = "chat_" + Date.now();

    const chat = {
        id,
        title: "New Chat",
        messages: []
    };

    chrome.storage.local.get(["chats"], (res) => {
        const chats = res.chats || {};

        chats[id] = chat;

        chrome.storage.local.set({
            chats,
            activeChatId: id
        });

        clearUI();
    });
}