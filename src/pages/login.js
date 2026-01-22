import { useState } from 'react';
import api from "../api";
import './login.css';

export default function Login({ onLoginSuccess }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    // Email validation
    const validateEmail = (email) => {
        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!email) {
            setEmailError("Email is required");
            return false;
        }
        if (!pattern.test(email)) {
            setEmailError("Please enter a valid email address");
            return false;
        }
        setEmailError("");
        return true;
    };

    // Password validation
    const validatePassword = (password) => {
        if (!password) {
            setPasswordError("Password is required");
            return false;
        }
        if (password.length < 6) {
            setPasswordError("Password must be at least 6 characters");
            return false;
        }
        if (password.length > 72) {
            setPasswordError("Password must be less than 72 characters");
            return false;
        }
        setPasswordError("");
        return true;
    };

    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);
        setError("");
    };

    const handlePasswordChange = (e) => {
        const value = e.target.value;
        setPassword(value);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Validate inputs
        const isEmailValid = validateEmail(email);
        const isPasswordValid = validatePassword(password);

        if (!isEmailValid || !isPasswordValid) {
            return;
        }

        setLoading(true);

        try {
            const endpoint = isLogin ? "/auth/login" : "/auth/register";
            const res = await api.post(endpoint, { email, password });

            if (isLogin) {
                // Store token and email
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("userEmail", res.data.email);
                onLoginSuccess();
            } else {
                // After registration, show success and switch to login
                setError("");
                alert(`Registration successful! Welcome ${res.data.email}. Please login.`);
                setIsLogin(true);
                setPassword("");
                setPasswordError("");
            }
        } catch (error) {
            console.error("Error:", error);
            const message = error.response?.data?.detail ||
                error.response?.data?.message ||
                (isLogin ? "Login failed. Please try again." : "Registration failed. Please try again.");
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const handleTabSwitch = (loginMode) => {
        setIsLogin(loginMode);
        setError("");
        setEmailError("");
        setPasswordError("");
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>GenAI Full-Stack</h1>
                    <p>{isLogin ? "Welcome back! Please enter your details." : "Create your account to get started."}</p>
                </div>

                <div className="auth-tabs">
                    <button
                        className={isLogin ? "active" : ""}
                        onClick={() => handleTabSwitch(true)}
                    >
                        Login
                    </button>
                    <button
                        className={!isLogin ? "active" : ""}
                        onClick={() => handleTabSwitch(false)}
                    >
                        Register
                    </button>
                </div>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={handleEmailChange}
                            onBlur={() => email && validateEmail(email)}
                            className={emailError ? "error" : ""}
                            required
                        />
                        {emailError && <span className="field-error">{emailError}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder={isLogin ? "Enter your password" : "Create a password (min 6 characters)"}
                            value={password}
                            onChange={handlePasswordChange}
                            onBlur={() => password && validatePassword(password)}
                            className={passwordError ? "error" : ""}
                            required
                        />
                        {passwordError && <span className="field-error">{passwordError}</span>}
                        {!isLogin && !passwordError && password.length > 0 && (
                            <span className="field-hint">
                                {password.length >= 6 ? "✓ Strong password" : `${6 - password.length} more characters needed`}
                            </span>
                        )}
                    </div>

                    <button type="submit" className="submit-btn" disabled={loading || emailError || passwordError}>
                        {loading ? "Processing..." : (isLogin ? "Login" : "Register")}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button onClick={() => handleTabSwitch(!isLogin)} className="toggle-btn">
                            {isLogin ? "Register" : "Login"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
