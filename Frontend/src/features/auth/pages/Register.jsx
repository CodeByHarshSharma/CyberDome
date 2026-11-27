import { useState } from 'react';
import { Link, Navigate } from 'react-router';
import { useSelector } from 'react-redux';
import { useAuth } from '../hook/useAuth.js';
import { getErrorMessage } from '../service/auth.api.js';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordField from '../components/PasswordField.jsx';
import GoogleButton from '../components/GoogleButton.jsx';

export default function Register() {
    const { handleRegister } = useAuth()
    const user = useSelector((state) => state.auth.user)

    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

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
            await handleRegister(formData)
        } catch (err) {
            setError(getErrorMessage(err, "Couldn't create your account. Check your connection and try again."))
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AuthLayout title="Create your account" subtitle="Use your email, or continue with Google.">
            {error && <div className="auth-error" role="alert">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
                <div className="auth-field">
                    <label htmlFor="fullName">Full name</label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        minLength={3}
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Jordan Lee"
                        required
                    />
                </div>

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
                    autoComplete="new-password"
                    minLength={6}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                />

                <button type="submit" className="auth-submit" disabled={isLoading}>
                    {isLoading ? "Creating account..." : "Create account"}
                </button>
            </form>

            <div className="auth-divider"><span>or</span></div>
            <GoogleButton />

            <p className="auth-switch">
                Already have an account? <Link to="/login">Sign in</Link>
            </p>
        </AuthLayout>
    )
}