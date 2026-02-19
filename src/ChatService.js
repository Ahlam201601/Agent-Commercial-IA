const N8N_WEBHOOK_URL = 'https://n8n.deontex.com/webhook/chat';

export const chatService = {
    async sendMessage(message, sessionId = 'default-session') {
        try {
            const response = await fetch(N8N_WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message,
                    sessionId,
                    language: 'fr' // Auto-detection handled by n8n
                }),
            });

            if (!response.ok) {
                throw new Error('Erreur de communication avec l\'agent');
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Chat Error:', error);
            throw error;
        }
    },

    getSessionId() {
        let id = localStorage.getItem('souk_session_id');
        if (!id) {
            id = 'session_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('souk_session_id', id);
        }
        return id;
    }
};
