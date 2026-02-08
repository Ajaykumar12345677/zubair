"use client";

import { useState, useEffect } from "react";
import { User } from "@/types";
import { useRouter } from "next/navigation";

export function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem("trust_verify_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email: string, portalKey: string) => {
        const storedUsers = JSON.parse(localStorage.getItem("trust_verify_all_users") || "[]");
        const foundUser = storedUsers.find((u: User) => u.email === email);

        if (foundUser) {
            localStorage.setItem("trust_verify_user", JSON.stringify(foundUser));
            setUser(foundUser);
            router.push("/dashboard");
            return true;
        }
        return false;
    };

    const signUp = (userData: User) => {
        const storedUsers = JSON.parse(localStorage.getItem("trust_verify_all_users") || "[]");
        if (storedUsers.some((u: User) => u.email === userData.email)) return false;

        const newList = [...storedUsers, userData];
        localStorage.setItem("trust_verify_all_users", JSON.stringify(newList));
        localStorage.setItem("trust_verify_user", JSON.stringify(userData));
        setUser(userData);
        router.push("/dashboard");
        return true;
    };

    const logout = () => {
        localStorage.removeItem("trust_verify_user");
        setUser(null);
        router.push("/login");
    };

    return { user, loading, login, signUp, logout };
}
