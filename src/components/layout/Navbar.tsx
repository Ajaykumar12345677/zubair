"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { Shield, LogOut, User as UserIcon } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 glass">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient">
                        <Shield className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">
                        TrustVerify<span className="text-primary">Engine</span>
                    </span>
                </Link>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-sm font-medium">
                                <UserIcon className="h-4 w-4" />
                                <span>{user.name}</span>
                                <span className="text-[10px] uppercase bg-primary/20 text-primary px-1.5 rounded-full">
                                    {user.role}
                                </span>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-destructive/10 hover:text-destructive transition-colors"
                            >
                                <LogOut className="h-4 w-4" />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
