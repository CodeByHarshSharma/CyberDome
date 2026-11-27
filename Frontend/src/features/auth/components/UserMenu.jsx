import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { useAuth } from '../hook/useAuth.js';
import '../auth.css';

export default function UserMenu() {
    const { user, initialized } = useSelector((state) => state.auth)
    const { handleLogout } = useAuth()

    if (!initialized) return null

    if (!user) {
        return (
            <div className="user-menu">
                <Link to="/login" className="user-menu-link">Sign in</Link>
            </div>
        )
    }

    return (
        <div className="user-menu">
            <span className="user-menu-name">{user.fullName.split(' ')[0]}</span>
            <button type="button" className="user-menu-button" onClick={handleLogout}>
                Sign out
            </button>
        </div>
    )
}