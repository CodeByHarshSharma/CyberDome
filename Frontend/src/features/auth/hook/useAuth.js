import { useDispatch } from "react-redux";
import { setUser, setInitialized } from "../state/auth.slice";
import { login, register, logout, getMe } from "../service/auth.api";

export const useAuth = () => {
    const dispatch = useDispatch()

    async function handleRegister({ email, password, fullName }) {
        const data = await register({ email, password, fullName })
        dispatch(setUser(data.user))
    }

    async function handleLogin({ email, password }) {
        const data = await login({ email, password })
        dispatch(setUser(data.user))
    }

    async function handleLogout(){
        try{
            await logout()
        }
        finally{
            dispatch(setUser(null))
        }
    }

    async function handleGetMe(){
        try{
            const data = await getMe()
            dispatch(setUser(data.user))
        }
        catch{
            dispatch(setUser(null))
        }
        finally{
            dispatch(setInitialized(true))
        }
    }

    return { handleRegister, handleLogin, handleLogout, handleGetMe }
}