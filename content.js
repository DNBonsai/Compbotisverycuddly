(() => {

    // Robot
    window.robot = document.createElement("img");
    window.robot.src = chrome.runtime.getURL("robot.png");
    window.robot.id = "robot-companion";
    window.robot.draggable = false;

    document.body.appendChild(window.robot);

    // Orb
    window.orb = document.createElement("img");
    window.orb.src = chrome.runtime.getURL("orb.png");
    window.orb.id = "orb";
    window.orb.draggable = false;

    document.body.appendChild(window.orb);

    function updateOrb() {
        const rect = robot.getBoundingClientRect();

        const t = performance.now() * 0.0015;

        // Perfect hand position
        orb.style.left = `${rect.left - 15}px`;
        orb.style.top = `${rect.top + 4 + Math.sin(t) * 6}px`;

        // Cube flip
        const rotateY = Math.sin(t) * 35;
        const rotateX = Math.cos(t * 0.8) * 20;

        orb.style.transform =
            `perspective(600px)
            rotateY(${rotateY}deg)
            rotateX(${rotateX}deg)`;

            requestAnimationFrame(updateOrb);
        }

    updateOrb();

    setInterval(() => {

        emitFlame(window.robot, 0.43); // left foot
        emitFlame(window.robot, 0.57); // right foot

    }, 40);

    function emitFlame(robot, xPercent) {

        const rect = robot.getBoundingClientRect();

        const baseX = rect.left + rect.width * xPercent;
        const baseY = rect.bottom - 14;

        const count = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
            const p = document.createElement("div");
            p.className = "jet-particle";

            // random spread under foot
            const offsetX = (Math.random() - 0.5) * 12;

            // random size
            const size = 2 + Math.random() * 4;
            p.style.left = `${baseX + offsetX}px`;
            p.style.top = `${baseY}px`;

            p.style.setProperty("--size", `${size}px`);
            p.style.setProperty("--moveX", `${(Math.random() - 0.5) * 14}px`);
            p.style.setProperty("--duration", `${0.7 + Math.random() * 0.4}s`);

            document.body.appendChild(p);

            setTimeout(() => p.remove(), 1200);
            if (Math.random() < 0.5) {
                p.style.borderRadius = "0";
            }

        }
    }

    // Speech bubble
    window.speechBubble = document.createElement("div");
    window.speechBubble.id = "robot-speech";
    window.speechBubble.style.display = "none";

    // Chat history
    window.chatHistory = document.createElement("div");
    window.chatHistory.id = "chat-history";

    // Chat input
    window.chatInput = document.createElement("input");
    window.chatInput.id = "chat-input";
    window.chatInput.placeholder = "Type a message...";

    // Close button
    window.closeButton = document.createElement("button");
    window.closeButton.id = "chat-close";
    window.closeButton.textContent = "✖";

    // Settings button
    window.settingsButton = document.createElement("button");
    window.settingsButton.id = "settings-btn";
    window.settingsButton.innerHTML = "⚙️";

    // Settings menu
    window.settingsMenu = document.createElement("div");
    window.settingsMenu.id = "settings-menu";

    window.settingsMenu.innerHTML = `
    <label>
        <input type="checkbox" id="strict-toggle">
        Strict Mode
    </label>

    <label>
        <input type="checkbox" id="emoji-toggle" checked>
        Emoji Thoughts
    </label>

    <hr>

    <strong>Thought Style</strong>

    <label>
        <input
            type="radio"
            name="thought-style"
            id="simple-style"
            checked>
        Simple Float
    </label>

    <label>
        <input
            type="radio"
            name="thought-style"
            id="bouncing-style">
        Bouncing Float
    </label>
    <hr>

    <button id="new-chat-btn">➕ New Chat</button>
    <button id="delete-chat-btn">🗑 Delete Chat</button>
`;

    // Default settings
    window.robotSettings = window.robotSettings || {
    strictMode: false,
    emojiMode: true,
    thoughtStyle: "simple"
    };

    // Assemble speech bubble
    window.speechBubble.appendChild(window.closeButton);
    window.speechBubble.appendChild(window.settingsButton);
    window.speechBubble.appendChild(window.settingsMenu);
    window.speechBubble.appendChild(window.chatHistory);
    window.speechBubble.appendChild(window.chatInput);

    document.body.appendChild(window.speechBubble);

    // Settings button open/close
    window.settingsButton.addEventListener("click", (e) => {

        e.stopPropagation();

        const isOpen =
            window.settingsMenu.style.display === "flex";

        if (isOpen) {

            window.settingsMenu.style.display = "none";
            window.settingsButton.classList.remove("active");

        } else {

            window.settingsMenu.style.display = "flex";
            window.settingsButton.classList.add("active");

        }

    });

    // Toggle handling
    document.addEventListener("change", (e) => {

        if (e.target.id === "strict-toggle") {

            window.robotSettings.strictMode =
                e.target.checked;

            console.log(
                "Strict Mode:",
                window.robotSettings.strictMode
            );

        }

        if (e.target.id === "emoji-toggle") {

            window.robotSettings.emojiMode =
                e.target.checked;

            console.log(
                "Emoji Mode:",
                window.robotSettings.emojiMode
            );

        }

        if (e.target.id === "simple-style") {

            window.robotSettings.thoughtStyle = "simple";

            console.log(
                "Thought Style:",
                window.robotSettings.thoughtStyle
            );

        }

        if (e.target.id === "bouncing-style") {

            window.robotSettings.thoughtStyle = "bouncing";

            console.log(
                "Thought Style:",
                window.robotSettings.thoughtStyle
            );
        }

    });

    // Close settings menu when clicking outside
    document.addEventListener("click", (e) => {

        if (
            !window.settingsMenu.contains(e.target) &&
            e.target !== window.settingsButton
        ) {

            window.settingsMenu.style.display = "none";
            window.settingsButton.classList.remove("active");

        }

    });

    // Position speech bubble beside robot
    window.updateSpeechPosition = function () {

        const rect =
            window.robot.getBoundingClientRect();

        window.speechBubble.style.left =
            (rect.right + 10) + "px";

        window.speechBubble.style.top =
            rect.top + "px";

    };

    window.clearUI = function () {
        if (window.chatHistory) {
            window.chatHistory.innerHTML = "";
        }
    };

    window.createNewChat = () => {

        const newChat = window.ChatStateAPI.createChat();

        window.ChatState.currentChatId = newChat.id;

        window.ChatStateAPI.setActiveChat(window.ChatState.currentChatId);

        window.clearUI();

        window.ChatUI.render();

        window.Sidebar.renderSidebar();
    };

    setTimeout(() => {
        const newBtn = document.getElementById("new-chat-btn");
        const delBtn = document.getElementById("delete-chat-btn");

        if (newBtn) {
            newBtn.addEventListener("click", () => {
                window.createNewChat?.();
            });
        }

        if (delBtn) {
            delBtn.addEventListener("click", () => {
                window.deleteChat?.(
                    window.ChatState.currentChatId
                );
            });
        
        }
    }, 0);

    window.deleteChat = (id) => {

        window.ChatStateAPI.deleteChat(id);

        const remaining = window.ChatStateAPI.getChats();

        if (remaining.length === 0) {
            const newChat = window.ChatStateAPI.createChat();
            window.ChatState.currentChatId = newChat.id;
        } else {
            window.ChatState.currentChatId = remaining[0].id;
        }

        window.ChatStateAPI.setActiveChat(window.ChatState.currentChatId);

        window.clearUI();

        window.ChatUI.render();

        window.Sidebar.renderSidebar();
    };

    window.chatSidebar = document.createElement("div");
    window.chatSidebar.id = "chat-sidebar";

    window.chatSidebar.innerHTML = `
        <div id="sidebar-toggle">💬</div>
        <div id="sidebar-content"></div>
        `;

    document.body.appendChild(window.chatSidebar);

    window.saveMessage = function (chatId, message, role) {
        console.log("saveMessage not implemented yet:", { chatId, message, role });
    };

    (async () => {
        await window.Storage.load();

        if (!window.ChatState.currentChatId && window.ChatStateAPI.getChats().length) {
            window.ChatState.currentChatId = window.ChatStateAPI.getChats()[0].id;
        }

        window.clearUI();
        window.ChatUI.render();
        window.Sidebar.renderSidebar();
    })();

    window.switchChat = (id) => {

        window.ChatState.currentChatId = id; // IMPORTANT SYNC

        window.clearUI();
        window.ChatUI.render();
        window.Sidebar.renderSidebar();
    };


})();