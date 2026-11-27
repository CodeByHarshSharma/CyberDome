import axios from "axios";

const authApiInstance = axios.create({
    baseURL: "",
    withCredentials: true
})

export async function register({ email, password, fullName }){
    const response = await authApiInstance.post('/api/auth/register', {
        email,
        password,
        fullName
    })
    return response.data
}

export async function login({ email, password }) {
    const response = await authApiInstance.post("/api/auth/login", {
        email,
        password
    })

    return response.data
}

export async function logout() {
    const response = await authApiInstance.post("/api/auth/logput")
    return response.data
}

export async function getMe() {
    const response = await authApiInstance.get("/api/auth/me")
    return response.data
}

export function getErrorMessage(err, fallback) {
    return err?.response?.data?.message || fallback
}