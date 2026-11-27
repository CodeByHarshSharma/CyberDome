import { useState } from 'react';

export default function PasswordField({ id, name, label, value, onChange, autoComplete, minLength, placeholder }) {
    const [visible, setVisible] = useState(false)

    return (
        <div className="auth-field">
            <label htmlFor={id}>{label}</label>
            <div className="auth-password">
                <input
                    id={id}
                    name={name}
                    type={visible ? "text" : "password"}
                    autoComplete={autoComplete}
                    minLength={minLength}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required
                />
                <button
                    type="button"
                    className="auth-toggle"
                    onClick={() => setVisible((prev) => !prev)}
                    aria-label={visible ? "Hide password" : "Show password"}
                >
                    {visible ? "Hide" : "Show"}
                </button>
            </div>
        </div>
    )
}
