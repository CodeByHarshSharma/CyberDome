import { useEffect } from 'react';
import { useAuth } from '../hook/useAuth.js';

export default function AuthBootstrap({ children }) {
    const { handleGetMe } = useAuth()

    useEffect(() => {
        handleGetMe()
    }, [])

    return children
}