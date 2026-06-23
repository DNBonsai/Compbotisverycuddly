function deleteChat(chatId) {

    chrome.storage.local.get(["chats", "activeChatId"], (res) => {

        let chats = res.chats || {};
        let activeId = res.activeChatId;

        delete chats[chatId];

        const remainingIds = Object.keys(chats);

        // 🧠 CASE 1: chats still exist
        if (remainingIds.length > 0) {

            if (activeId === chatId) {
                activeId = remainingIds[0];
            }

            chrome.storage.local.set({
                chats,
                activeChatId: activeId
            });

            loadChat(activeId);
            return;
        }

        // 🧠 CASE 2: NO CHATS LEFT → force reset
        const newId = "chat_" + Date.now();

        const newChat = {
            id: newId,
            title: "New Chat",
            messages: []
        };

        chats = {
            [newId]: newChat
        };

        chrome.storage.local.set({
            chats,
            activeChatId: newId
        });

        loadChat(newId);
        clearUI(); // optional but recommended
    });
}