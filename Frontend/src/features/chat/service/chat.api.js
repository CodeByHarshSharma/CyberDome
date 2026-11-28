import axios from 'axios';

const chatApiInstance = axios.create({
    baseURL: "",
    withCredentials: true
})

export async function getChats(){
    const response = await chatApiInstance.get('/api/chat')
    return response.data
}

export async function listChats(chatId){
    const response = await chatApiInstance.get(`/api/chat/${chatId}`)
    return response.data
}

export async function deleteChats(chatId){
    const response = await chatApiInstance.delete(`/api/chat/${chatId}`)
    return response.data
}