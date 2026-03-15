const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const historyList = document.getElementById('history-list');

// 1. New Chat: Resets main window, but History stays in sidebar
function startNewChat() {
    chatBox.innerHTML = `<div class="msg bot">New session started. How can I help you today?</div>`;
}

// 2. Emergency Toggle
function toggleEmergency() {
    document.getElementById('emergency-modal').classList.toggle('hidden');
}

// 3. Atmosphere Toggle
document.getElementById('theme-btn').onclick = function() {
    document.body.classList.toggle('dark-mode');
    this.style.transform = "scale(0.9)";
    setTimeout(() => this.style.transform = "scale(1)", 200);
};

// 4. Send Message Logic
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMsg(text, 'user');
    saveHistory(text); // Stays in sidebar history
    userInput.value = "";

    const loadingId = addLoading();

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text + " (Please format your answer strictly in bullet points)" })
        });
        const data = await response.json();
        
        removeLoading(loadingId);
        appendMsg(data.reply, 'bot');
    } catch (e) {
        removeLoading(loadingId);
        appendMsg("System error. Check your server.", 'bot');
    }
}

function appendMsg(text, sender) {
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    div.innerText = text;
    chatBox.appendChild(div);
    document.getElementById('chat-viewport').scrollTo({ top: chatBox.scrollHeight, behavior: 'smooth' });
}

function addLoading() {
    const id = 'load-' + Date.now();
    const div = document.createElement('div');
    div.id = id;
    div.className = 'loading-pulse';
    div.innerHTML = '<div class="pulse-dot"></div><div class="pulse-dot"></div><div class="pulse-dot"></div>';
    chatBox.appendChild(div);
    return id;
}

function removeLoading(id) { document.getElementById(id)?.remove(); }

function saveHistory(text) {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerText = text;
    item.onclick = () => { userInput.value = text; sendMessage(); };
    historyList.prepend(item);
}

document.getElementById('send-btn').onclick = sendMessage;
userInput.onkeypress = (e) => { if (e.key === 'Enter') sendMessage(); };