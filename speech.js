const messages = [
    "Hello! Need help?",
    "I'm watching this page...",
    "You again 😄",
    "What are you doing?",
    "I'm here 👀"
];

function getRandomMessage() {
    return messages[Math.floor(Math.random() * messages.length)];
}

window.robot.addEventListener("click", () => {

    // If already open, do nothing
    if (window.speechBubble.style.display === "block") {
        return;
    }

    if (window.chatHistory.innerHTML.trim() === "") {

        window.chatHistory.innerHTML =
            `<div><b>Bot:</b> ${getRandomMessage()}</div>`;

    }

    window.speechBubble.style.display = "block";

    window.updateSpeechPosition();

});