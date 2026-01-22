import { useState } from 'react';
import Upload from '../components/upload';
import ChatBox from '../components/Chatbox';
import './Home.css';

// Helper function to get cookie value
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

export default function Home({ onLogout }) {
    const userEmail = localStorage.getItem('userEmail') || getCookie('user_email') || 'User';

    return (
        <div className="home-container">
            {/* Header */}
            <header className="home-header">
                <div className="header-content">
                    <div className="logo-section">
                        <h1>GenAI Assistant</h1>
                        <p className="subtitle">AI-Powered Document Chat</p>
                    </div>
                    <div className="user-section">
                        <div className="user-info">
                            <div className="user-avatar">{userEmail.charAt(0).toUpperCase()}</div>
                            <span className="user-email">{userEmail}</span>
                        </div>
                        <button onClick={onLogout} className="logout-btn">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="home-main">
                <div className="content-wrapper">
                    {/* Welcome Section */}
                    <section className="welcome-section">
                        <h2>Welcome back</h2>
                        <p>Upload a document and start chatting with AI about its contents.</p>
                    </section>

                    {/* Upload Section */}
                    <section className="upload-section">
                        <div className="section-card">
                            <div className="card-header">
                                <div className="icon-wrapper">📄</div>
                                <div>
                                    <h3>Upload Document</h3>
                                    <p>Upload a PDF document to analyze</p>
                                </div>
                            </div>
                            <div className="card-content">
                                <Upload />
                            </div>
                        </div>
                    </section>

                    {/* Chat Section */}
                    <section className="chat-section">
                        <div className="section-card chat-card">
                            <div className="card-header">
                                <div className="icon-wrapper">💬</div>
                                <div>
                                    <h3>AI Chat</h3>
                                    <p>Ask questions about your document</p>
                                </div>
                            </div>
                            <div className="card-content">
                                <ChatBox />
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="home-footer">
                <p>Developed by Himanshu</p>
            </footer>
        </div>
    );
}
