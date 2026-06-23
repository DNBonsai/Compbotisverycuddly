(() => {

    window.ChatState = {
        chats: {},
        currentChatId: null
    };

    function createChat() {
        const id = crypto.randomUUID();

        window.ChatState.chats[id] = {
            id,
            title: "New Chat",
            messages: [
                {
                    role: "bot",
                    content: "Hello! How can I help you today?"
                }
            ]
        };

        return id;
    }

    function deleteChat(id) {

        delete window.ChatState.chats[id];

        const keys = Object.keys(window.ChatState.chats);

        if (keys.length === 0) {

            const newId = createChat();
            window.ChatState.currentChatId = newId;
            return newId;
        }

        window.ChatState.currentChatId = keys[0];
        return window.ChatState.currentChatId;
    }

    function getCurrentChat() {
        return window.ChatState.chats[window.ChatState.currentChatId];
    }

    function getChats() {
        return window.ChatState.chats;
    }

    function setActiveChat(id) {
        window.ChatState.currentChatId = id;
    }

    window.ChatStateAPI = {
        createChat,
        deleteChat,
        getCurrentChat,
        getChats, 
        setActiveChat
    };

})();