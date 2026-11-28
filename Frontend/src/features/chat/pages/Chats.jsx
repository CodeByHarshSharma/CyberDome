import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { useChat } from '../hook/useChat.js';
import '../chat.css';

function formatDate(value) {
    return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export default function Sidebar() {
    const { user, initialized } = useSelector((state) => state.auth)
    const { items, selectedId, loading, error } = useSelector((state) => state.chat)
    const {
        handleGetChat, handleOpenChat, handleDeleteChat,
        handleNewChat, handleResetChat
    } = useChat()

    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        if (user) {
            handleGetChat()
        } else {
            handleResetChat()
        }
    }, [user?.id])

    const startNew = () => {
        setIsOpen(false)
        handleNewChat()
    }

    const openChat = (chatId) => {
        setIsOpen(false)
        handleOpenChat(chatId)
    }

    const removeChat = (chatId) => {
        if (!window.confirm('Delete this chat from your chat?')) return
        handleDeleteChat(chatId)
    }

    return (
        <>
            <button
                type="button"
                className="chat-toggle"
                onClick={() => setIsOpen(true)}
                aria-label="Open chat"
            >
                ☰
            </button>

            <aside className={`chat-sidebar ${isOpen ? 'is-open' : ''}`}>
                <div className="chat-top">
                    <button type="button" className="chat-new" onClick={startNew}>
                        New Chat
                    </button>
                </div>

                <div className="chat-body">
                    {!initialized ? null : !user ? (
                        <p className="chat-note">
                            <Link to="/login">Sign in</Link> to keep your past chats. You can
                            still run the arena, but nothing is saved.
                        </p>
                    ) : (
                        <>
                            <p className="chat-heading">
                                Chat <span>{items.length}</span>
                            </p>

                            {error && <p className="chat-error" role="alert">{error}</p>}
                            {loading && items.length === 0 && <p className="chat-note">Loading...</p>}
                            {!loading && !error && items.length === 0 && (
                                <p className="chat-note">
                                    Chats you run while signed in will show up here.
                                </p>
                            )}

                            <ul className="chat-list">
                                {items.map((item) => (
                                    <li
                                        key={item.id}
                                        className={`chat-item ${selectedId === item.id ? 'is-active' : ''}`}
                                    >
                                        <button
                                            type="button"
                                            className="chat-open"
                                            onClick={() => openChat(item.id)}
                                        >
                                            <span className="chat-item-title">{item.title}</span>
                                            <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
                                        </button>
                                        <button
                                            type="button"
                                            className="chat-delete"
                                            onClick={() => removeChat(item.id)}
                                            aria-label={`Delete ${item.title}`}
                                        >
                                            ×
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </aside>

            {isOpen && (
                <button
                    type="button"
                    className="chat-backdrop"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                />
            )}
        </>
    )
}