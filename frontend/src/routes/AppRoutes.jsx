import React from 'react';
import '../styles/auth.css';

export default function UserRegister() {
    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1 className="auth-title">User Register</h1>
                <p className="auth-sub">Create an account to start ordering.</p>
                <form className="auth-form" onSubmit={e => e.preventDefault()}>
                    <label className="auth-label">
                        Full name
                        <input className="auth-input" name="name" placeholder="Jane Doe" />
                    </label>
                    <label className="auth-label">
                        Email
                        <input className="auth-input" type="email" name="email" placeholder="you@example.com" />
                    </label>
                    <label className="auth-label">
                        Password
                        <input className="auth-input" type="password" name="password" placeholder="••••••••" />
                    </label>
                    <button className="auth-button" type="submit">Register</button>
                </form>
                <div className="auth-footer">
                    <a href="/login/user">Already have an account? Log in</a>
                    <a href="/register/partner" className="muted">Sign up as food partner</a>
                </div>
            </div>
        </div>
    );
}