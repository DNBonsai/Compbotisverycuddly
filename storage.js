(() => {

    const KEY = "robot_chats";

    window.Storage = {

        save() {
            chrome.storage.local.set({
                [KEY]: window.ChatState.chats
            });
        },

        async load() {
            const data = await chrome.storage.local.get(KEY);

            window.ChatState.chats = data[KEY] || {};

            const keys = Object.keys(window.ChatState.chats);

            if (keys.length === 0) {
                const id = window.ChatStateAPI.createChat();
                window.ChatState.currentChatId = id;
            } else {
                window.ChatState.currentChatId = keys[0];
            }
        }
    };

})();