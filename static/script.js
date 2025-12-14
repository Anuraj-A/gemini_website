async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const message = inputField.value.trim();

    if (message === "") return;

    // 1. Add User Message to Chat
    addMessage(message, 'user-message');
    inputField.value = '';

    // 2. Add a "Typing..." placeholder
    const typingIndicator = addMessage("Thinking...", 'bot-message');

    try {
        // 3. Send data to Flask Backend
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        });

        const data = await response.json();

        // 4. Update the placeholder with actual response
        typingIndicator.innerText = data.response || "Error: Could not get response.";
        
    } catch (error) {
        typingIndicator.innerText = "Error: Something went wrong.";
        console.error("Error:", error);
    }
}

// Helper function to add messages to the UI
function addMessage(text, className) {
    const chatBox = document.getElementById('chat-box');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to bottom
    return msgDiv; // Return div for further updates
}

// Allow pressing "Enter" to send
document.getElementById("user-input").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});