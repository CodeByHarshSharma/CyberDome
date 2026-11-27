import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router';
import { useSelector } from 'react-redux';
import { useAuth } from '../hook/useAuth.js';
import { getErrorMessage } from '../service/auth.api.js';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordField from '../components/PasswordField.jsx';
import GoogleButton from '../components/GoogleButton.jsx';

const URL_ERRORS = {
    google: "Google sign-in didn't complete. Try again, or sign in with your email.",
    google_unavailable: "Google sign-in isn't set up on this server. Use your email and password."
}

export default function Login() {
    const { handleLogin } = useAuth()
    const user = useSelector((state) => state.auth.user)
    const [params] = useSearchParams()

    const [formData, setFormData] = useState({ email: '', password: '' })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(URL_ERRORS[params.get('error')] ?? '')

    
    if (user) return <Navigate to="/" replace />

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (error) setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            await handleLogin(formData)
        } catch (err) {
            setError(getErrorMessage(err, "Couldn't sign you in. Check your connection and try again."))
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AuthLayout title="Welcome back" subtitle="Sign in to your CyberDome account.">
            {error && <div className="auth-error" role="alert">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
                <div className="auth-field">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                    />
                </div>

                <PasswordField
                    id="password"
                    name="password"
                    label="Password"
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Your password"
                />

                <button type="submit" className="auth-submit" disabled={isLoading}>
                    {isLoading ? "Signing in..." : "Sign in"}
                </button>
            </form>

            <div className="auth-divider"><span>or</span></div>
            <GoogleButton />

            <p className="auth-switch">
                New to CyberDome? <Link to="/register">Create an account</Link>
            </p>
        </AuthLayout>
    )
}