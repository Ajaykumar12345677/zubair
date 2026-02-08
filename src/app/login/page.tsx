"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Shield, Mail, Lock, User as UserIcon, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState<"student" | "faculty">("student");
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [portalKey, setPortalKey] = useState("");
    const { login, signUp } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isLogin) {
            const success = login(email, portalKey);
            if (!success) alert("Invalid credentials or user not found. Please sign up.");
        } else {
            if (!email || !name) return;
            signUp({
                id: Math.random().toString(36).substr(2, 9),
                name,
                email,
                role,
            });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-secondary/30">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.1)_0%,transparent_40%),radial-gradient(circle_at_80%_80%,rgba(168,85,247,0.1)_0%,transparent_40%)]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 mb-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient">
                            <Shield className="h-7 w-7 text-white" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">TrustVerify</span>
                    </Link>
                    <h1 className="text-3xl font-bold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
                    <p className="text-muted-foreground">{isLogin ? "Sign in to your portal" : "Join the academic network"}</p>
                </div>

                <div className="premium-card rounded-3xl p-8 bg-card shadow-2xl">
                    <div className="flex p-1 bg-secondary rounded-xl mb-8">
                        <button
                            onClick={() => setRole("student")}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${role === "student" ? "bg-card shadow-sm text-primary" : "text-muted-foreground"
                                }`}
                        >
                            Student
                        </button>
                        <button
                            onClick={() => setRole("faculty")}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${role === "faculty" ? "bg-card shadow-sm text-primary" : "text-muted-foreground"
                                }`}
                        >
                            Faculty
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold ml-1">Full Name</label>
                                <div className="relative">
                                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full bg-secondary border-transparent focus:bg-card focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-xl py-3 pl-11 pr-4 transition-all outline-none"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-semibold ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="email"
                                    required
                                    placeholder="john@example.edu"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-secondary border-transparent focus:bg-card focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-xl py-3 pl-11 pr-4 transition-all outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold ml-1">Portal Access Key</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={portalKey}
                                    onChange={(e) => setPortalKey(e.target.value)}
                                    className="w-full bg-secondary border-transparent focus:bg-card focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-xl py-3 pl-11 pr-4 transition-all outline-none"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient text-white font-bold py-4 rounded-xl mt-6 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
                        >
                            {isLogin ? "Enter Dashboard" : "Register Now"} <ArrowRight className="h-5 w-5" />
                        </button>
                    </form>

                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="w-full text-center mt-6 text-sm font-medium text-primary hover:underline"
                    >
                        {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
                    </button>
                </div>

                <p className="text-center mt-8 text-sm text-muted-foreground">
                    Academic portal managed by your institution.
                </p>
            </motion.div>
        </div>
    );
}
