import React, { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { setAuthToken } from "../api/apiClient";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem("mbegu_user")) || null; }
        catch { return null; }
    });

    const [token, setToken] = useState(() => localStorage.getItem("mbegu_token"));

    useEffect(() => {
        setAuthToken(token);
    }, [token]);

    const login = ({ token, user }) => {
        setToken(token);
        setUser(user);
        localStorage.setItem("mbegu_token", token);
        localStorage.setItem("mbegu_user", JSON.stringify(user));
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("mbegu_token");
        localStorage.removeItem("mbegu_user");
        setAuthToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
