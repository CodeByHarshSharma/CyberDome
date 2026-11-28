import { useSelector } from 'react-redux'
import ChatInterface from '../components/Chat/ChatInterface'
import UserMenu from '../features/auth/components/UserMenu.jsx'
import Chat from '../features/chat/pages/Chats.jsx'

export default function HomePage() {
    const { activeChat, viewKey } = useSelector((state) => state.chat)

    return (
        <div className="arena-shell">
            <Chat />
            <div className="arena-shell-main">
                <UserMenu />
                {/* A new key remounts the arena, which is how the sidebar
                    opens a saved round or starts a fresh one */}
                <ChatInterface key={viewKey} initialChat={activeChat} />
            </div>
        </div>
    )
}