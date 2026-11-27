import '../auth.css';


function Duel() {
    return (
        <div className="auth-duel" aria-hidden="true">
            <div className="auth-duel-row">
                <span>Solution 1</span>
                <div className="auth-track"><i className="auth-fill auth-fill-win" style={{ "--w": "88%" }} /></div>
                <b>8.8</b>
            </div>
            <div className="auth-duel-row">
                <span>Solution 2</span>
                <div className="auth-track"><i className="auth-fill" style={{ "--w": "71%" }} /></div>
                <b>7.1</b>
            </div>
            <p className="auth-duel-verdict">Judge: Solution 1 handles more edge cases.</p>
        </div>
    )
}

export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="auth-page">
            <aside className="auth-aside">
                <span className="auth-brand">CyberDome</span>

                <div>
                    <Duel />
                    <h2 className="auth-pitch">Two models answer. A judge scores both.</h2>
                    <p className="auth-pitch-sub">
                        Ask one question and compare two independent solutions with a scored verdict.
                    </p>
                </div>
            </aside>

            <main className="auth-main">
                <div className="auth-card">
                    <span className="auth-brand auth-brand-mobile">CyberDome</span>
                    <h1>{title}</h1>
                    <p className="auth-subtitle">{subtitle}</p>
                    {children}
                </div>
            </main>
        </div>
    )
}