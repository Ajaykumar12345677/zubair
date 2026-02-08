"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Navbar } from "@/components/layout/Navbar";
import { FileUploader } from "@/components/dashboard/FileUploader";
import { extractTextFromPDF } from "@/lib/pdf-parser";
import { runFullAnalysis } from "@/lib/analysis-engine";
import { VerificationReport } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, History, Zap, ShieldCheck } from "lucide-react";
import { ResultsDashboard } from "@/components/dashboard/ResultsDashboard";

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const [report, setReport] = useState<VerificationReport | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [history, setHistory] = useState<VerificationReport[]>([]);

    useEffect(() => {
        if (!user) return;
        const storedHistory = localStorage.getItem(`trust_verify_history_${user.id}`);
        if (storedHistory) {
            setHistory(JSON.parse(storedHistory));
        } else {
            setHistory([]);
        }
    }, [user]);

    const handleFileSelect = async (file: File) => {
        setIsAnalyzing(true);
        try {
            // Small delay to show UI transitions
            await new Promise(r => setTimeout(r, 1500));

            const pages = await extractTextFromPDF(file);
            const result = await runFullAnalysis(file.name, pages);

            setReport(result);

            // Update history for this specific user
            if (user) {
                const newHistory = [result, ...history].slice(0, 10);
                setHistory(newHistory);
                localStorage.setItem(`trust_verify_history_${user.id}`, JSON.stringify(newHistory));
            }

        } catch (error: any) {
            console.error("Analysis failed", error);
            alert(`Analysis failed: ${error.message || "Please ensure it's a valid academic document."}`);
        } finally {
            setIsAnalyzing(false);
        }
    };

    if (loading) return null;

    return (
        <div className="min-h-screen bg-secondary/20">
            <Navbar />

            <main className="container mx-auto px-4 py-8">
                <AnimatePresence mode="wait">
                    {!report ? (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="max-w-4xl mx-auto"
                        >
                            <div className="flex flex-col md:flex-row gap-8 mb-12">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                            <LayoutDashboard className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h1 className="text-3xl font-bold">Project Portal</h1>
                                            <p className="text-muted-foreground">Upload your document for TOC-aware analysis</p>
                                        </div>
                                    </div>

                                    <FileUploader onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
                                </div>

                                <div className="w-full md:w-80 space-y-6">
                                    <div className="premium-card rounded-2xl p-6 bg-card border-l-4 border-l-primary">
                                        <div className="flex items-center gap-2 mb-4 text-primary">
                                            <Zap className="h-5 w-5" />
                                            <h3 className="font-bold">Usage Quota</h3>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Reports remaining</span>
                                                <span className="font-bold">{Math.max(0, 25 - history.length)} / 25</span>
                                            </div>
                                            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary transition-all duration-1000"
                                                    style={{ width: `${Math.max(0, (1 - history.length / 25) * 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="premium-card rounded-2xl p-6 bg-card">
                                        <div className="flex items-center gap-2 mb-4">
                                            <History className="h-5 w-5 text-muted-foreground" />
                                            <h3 className="font-bold">Recent History</h3>
                                        </div>
                                        <div className="space-y-3">
                                            {history.length > 0 ? history.map((h) => (
                                                <button
                                                    key={h.id}
                                                    onClick={() => setReport(h)}
                                                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-secondary transition-colors text-left"
                                                >
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium truncate">{h.fileName}</p>
                                                        <p className="text-[10px] text-muted-foreground">{new Date(h.timestamp).toLocaleDateString()}</p>
                                                    </div>
                                                    <div className={`text-xs font-bold ${h.overallScore > 80 ? 'text-emerald-500' : 'text-amber-500'}`}>
                                                        {h.overallScore}%
                                                    </div>
                                                </button>
                                            )) : (
                                                <p className="text-xs text-muted-foreground text-center py-4">No recent analyses found.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                        >
                            <div className="mb-6 flex items-center justify-between">
                                <button
                                    onClick={() => setReport(null)}
                                    className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <LayoutDashboard className="h-4 w-4" />
                                    Back to Dashboard
                                </button>
                                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-sm font-bold border border-emerald-500/20">
                                    <ShieldCheck className="h-4 w-4" />
                                    Analysis Verified
                                </div>
                            </div>

                            <ResultsDashboard report={report} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}
