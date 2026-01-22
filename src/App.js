import { useState, useEffect } from 'react';
import Login from "./pages/login.js";
import Home from "./pages/Home.js";
import api from "./api.js";

// Helper function to get cookie value
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Check if user is already logged in on mount
    useEffect(() => {
        // Check both localStorage token and cookie
        const token = localStorage.getItem("token");
        const cookieToken = getCookie("auth_token");

        if (token || cookieToken) {
            setIsLoggedIn(true);
        }
    }, []);

    // Logout handler
    const handleLogout = async () => {
        try {
            // Call backend logout to clear cookies
            await api.post("/auth/logout");
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            // Clear localStorage
            localStorage.removeItem("token");
            localStorage.removeItem("userEmail");
            setIsLoggedIn(false);
        }
    };

    // Show login page if not logged in
    if (!isLoggedIn) {
        return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
    }

    // Show home page after login
    return <Home onLogout={handleLogout} />;
}
