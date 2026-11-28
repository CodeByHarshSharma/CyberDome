import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    items: [],
    activeChat: null,
    selectedId: null,
    viewKey: 0,
    loading: false,
    error: null
}

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        setItems: (state, action) => {
            state.items = action.payload
        },
        addItem: (state, action) => {
            state.items = [
                action.payload,
                ...state.items.filter((items) => items.id !== action.payload.id)
            ].slice(0, 50)
        },
        removeItem: (state, action) => {
            const id = action.payload
            state.items = state.items.filter((item) => item.id !== id)

            if (state.selectedId === id) {
                state.selectedId = null
            }

            if (state.activeChat?.id === id) {
                state.activeChat = null
                state.viewKey += 1
            }
        },
        openChat: (state, action) => {
            state.activeChat = action.payload
            state.selectedId = action.payload.id
            state.viewKey += 1
        },
        selectChat: (state, action) => {
            state.selectedId = action.payload
        },
        startNewChat: (state) => {
            state.activeChat = null
            state.selectedId = null
            state.viewKey += 1
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        resetChat: (state) => ({
            ...initialState,
            viewKey: state.viewKey + 1
        })
    }
})


export const {
    setItems,
    addItem,
    removeItem,
    openChat,
    selectChat,
    startNewChat,
    setLoading,
    setError,
    resetChat
} = chatSlice.actions

export default chatSlice.reducer