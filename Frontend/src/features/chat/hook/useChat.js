import { useDispatch } from "react-redux";
import { setUser } from "../../auth/state/auth.slice.js";
import { openChat, addItem, removeItem, resetChat, selectChat, setError, setItems, setLoading, startNewChat } from "../state/chat.slice.js";
import { getChats, listChats, deleteChats } from '../service/chat.api.js';

export const useChat = () => {
    const dispatch = useDispatch()

    function handleFailure(err, fallback) {
        if (err.response?.status === 401) {
            dispatch(setUser(null))
            return
        }
        dispatch(setError(err.response?.data?.message || fallback))
    }

    async function handleGetChat() {
        dispatch(setLoading(true))
        dispatch(setError(null))

        try {
            const data = await getChats()
            dispatch(setItems(data.chats))
        }
        catch (err) {
            handleFailure(err, "Couldn't load you chat")
        }
        finally {
            dispatch(setLoading(false))
        }
    }

    async function handleOpenChat(chatId) {
        dispatch(setError(null))

        try {
            const data = await listChats(chatId)
            dispatch(openChat(data.chat))
        }
        catch (err) {
            handleFailure(err, "Couldn't open that chat")
        }
    }

    async function handleDeleteChat(chatId) {
        dispatch(setError(null))

        try {
            await deleteChats(chatId)
            dispatch(removeItem(chatId))
        }
        catch (err) {
            handleFailure(err, "Couldn't delete that chat")
        }
    }


    function handleChatComplete({ chat }) {
        if (!chat) return

        dispatch(addItem({
            id: chat.id,
            title: chat.title,
            createAt: chat.createdAt
        }))
        dispatch(selectChat(chat.id))
    }

    function handleNewChat() {
        dispatch(startNewChat())
    }

    function handleResetChat() {
        dispatch(resetChat())
    }

    return {
        handleGetChat,
        handleOpenChat,
        handleDeleteChat,
        handleChatComplete,
        handleNewChat,
        handleResetChat
    }
}