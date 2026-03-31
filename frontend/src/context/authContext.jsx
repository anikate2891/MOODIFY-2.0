import { createContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { getMe } from "../api/auth.api.js";
import { logoutUser } from "../api/auth.api.js";
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const logout = async ()=>{
        await logoutUser();
        setUser(null);
    }

    useEffect(() => {
        if (document.cookie.includes('token')) {
            getMe()
            .then(res => setUser(res.data.user))
            .catch(() => setUser(null))
        }
}, [])

    return (
        <AuthContext.Provider value={{ user, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider }