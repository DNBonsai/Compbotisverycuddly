(() => {

    function renderSidebar() {

        const container =
            document.getElementById("sidebar-content");

        container.innerHTML = "";

        const newBtn = document.createElement("div");

        newBtn.className = "chat-item";
        newBtn.textContent = "➕ New Chat";

        newBtn.onclick = () => {
            window.createNewChat(); 
        };

        container.appendChild(newBtn);

        Object.values(window.ChatState.chats).forEach(chat => {

            const div = document.createElement("div");
            div.className = "chat-item";

            div.textContent = chat.title || "Chat";

            if (chat.id === window.ChatState.currentChatId) {
                div.classList.toggle("active", chat.id === window.ChatState.currentChatId);
            }

            div.onclick = () => {
                window.switchChat(chat.id); 
            };

            container.appendChild(div);
        });
    }

    window.Sidebar = { renderSidebar };

})();