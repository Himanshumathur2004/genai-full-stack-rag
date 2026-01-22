import api from "../api";
import { useState } from "react";
import './Chatbox.css';

export default function ChatBox() {
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const ask = async () => {
        if (!query.trim()) {
            setError("Please enter a question");
            return;
        }

        setLoading(true);
        setError("");

        // Add user message to chat
        const userMessage = { type: 'user', text: query };
        setMessages(prev => [...prev, userMessage]);

        try {
            const res = await api.post("/chat/testuser", { query });

            // Add AI response to chat
            const aiMessage = { type: 'ai', text: res.data.answer };
            setMessages(prev => [...prev, aiMessage]);

            // Clear input
            setQuery("");
        } catch (error) {
            console.error("Error:", error);
            const errorMsg = error.response?.data?.detail ||
                "Failed to get answer. Please make sure you've uploaded a document.";
            setError(errorMsg);

            // Remove the user message if request failed
            setMessages(prev => prev.slice(0, -1));
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            ask();
        }
    };

    return (
        <div className="chatbox-container">
            {/* Messages Display */}
            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">💬</div>
                        <p>No messages yet</p>
                        <span>Upload a document and start asking questions!</span>
                    </div>
                ) : (
                    messages.map((msg, idx) => (
                        <div key={idx} className={`message ${msg.type}-message`}>
                            <div className="message-avatar">
                                {msg.type === 'user' ? '👤' : '🤖'}
                            </div>
                            <div className="message-content">
                                <div className="message-text">{msg.text}</div>
                            </div>
                        </div>
                    ))
                )}
                {loading && (
                    <div className="message ai-message">
                        <div className="message-avatar">🤖</div>
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Error Display */}
            {error && (
                <div className="chat-error">
                    <span className="error-icon">⚠️</span>
                    {error}
                </div>
            )}

            {/* Input Area */}
            <div className="input-container">
                <input
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask a question about your document..."
                    disabled={loading}
                    className="chat-input"
                />
                <button
                    onClick={ask}
                    disabled={loading || !query.trim()}
                    className="send-button"
                >
                    {loading ? '⏳' : '➤'}
                </button>
            </div>
        </div>
    );
}
