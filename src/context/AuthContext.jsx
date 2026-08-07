import { createContext, useContext, useEffect, useState } from "react";
import { setAccessToken as setTokenInClient } from "../api/apiClient";


const AuthContext = createContext(null);
const baseUrl = import.meta.env.VITE_BASE_URL;

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    function setAccessTokenState(token) {
        setAccessToken(token);
        setTokenInClient(token);
    }

    useEffect(() => {

        async function restoreSession() {
            try {
                setIsLoading(true)
                const res = await fetch(`${baseUrl}/api/auth/refresh-token`, { method: "GET", credentials: "include" })
                if (!res.ok) throw new Error("Token not found")
                const data = await res.json();
                // setAccessTokenState(data.accessToken)
                // if (!res.success) throw new Error("Token not found")
            } catch (err) {
                console.log(err)
            }
            finally {
                setIsLoading(false)
            }
        }
        restoreSession();
    }, [])

    return (
        <AuthContext.Provider value={{ accessToken, setAccessTokenState, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}