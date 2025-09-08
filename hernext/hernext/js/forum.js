document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatHistory = document.getElementById('chat-history');

    let chatMessages = JSON.parse(localStorage.getItem('hernextChats')) || [];
    renderChatMessages();

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newMessage = {
            text: chatInput.value,
            timestamp: new Date().toLocaleString()
        };

        chatMessages.push(newMessage);
        localStorage.setItem('hernextChats', JSON.stringify(chatMessages));
        renderChatMessages();
        chatInput.value = '';
    });

    function renderChatMessages() {
        if (chatMessages.length === 0) {
            chatHistory.innerHTML = '<p>No discussions yet. Start the conversation!</p>';
            return;
        }

        chatHistory.innerHTML = chatMessages.map(msg => `
            <div class="chat-message">
                <p>${msg.text}</p>
                <small>${msg.timestamp}</small>
            </div>
        `).join('');
        
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
});
