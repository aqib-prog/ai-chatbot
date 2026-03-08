const inputMessage = document.getElementById("inputMessage");
const sendButton = document.getElementById("sendButton");
const chatBox = document.getElementById("chatBody");

async function sendMessage() {
  const message = inputMessage.value.trim();
  if (!message) return;
  appendMessage(message, "user");
  inputMessage.value = "";
  sendButton.disabled = true;
  inputMessage.disabled = true;

  try {
    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    appendMessage(data.reply, "bot");
  } catch (error) {
    appendMessage("Error: " + error.message, "bot");
  } finally {
    sendButton.disabled = false;
    inputMessage.disabled = false;
    inputMessage.focus();
  }
}

function appendMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);

  const textBubble = document.createElement("span");
  textBubble.classList.add("text-bubble");
  textBubble.textContent = text;

  if (sender == "bot") {
    const botIcon = document.createElement("span");
    botIcon.classList.add("bot-icon");
    botIcon.textContent = "🤖";
    messageDiv.appendChild(botIcon);
  }
  messageDiv.appendChild(textBubble);
  chatBox.appendChild(messageDiv);

  chatBox.scrollTop = chatBox.scrollHeight;
}

// Event listener
sendButton.addEventListener("click", sendMessage);
inputMessage.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
``;
