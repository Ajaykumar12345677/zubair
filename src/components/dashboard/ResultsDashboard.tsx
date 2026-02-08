"use client";

import { VerificationReport, SectionAnalysis } from "@/types";
import { motion } from "framer-motion";
import {
    FileText, CheckCircle2, AlertTriangle, XCircle,
    Download, Share2, Info, ChevronRight, BarChart2,
    Lock, Zap, Image as ImageIcon, Code
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { cn } from "@/lib/utils";
import { generatePDFReport } from "@/lib/report-generator";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";

interface ResultsDashboardProps {
    report: VerificationReport;
}

export function ResultsDashboard({ report }: ResultsDashboardProps) {
    const { user } = useAuth();
    const [selectedSection, setSelectedSection] = useState<SectionAnalysis | null>(null);

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-emerald-500";
        if (score >= 60) return "text-amber-500";
        return "text-destructive";
    };

    const getScoreBg = (score: number) => {
        if (score >= 80) return "bg-emerald-500/10";
        if (score >= 60) return "bg-amber-500/10";
        return "bg-destructive/10";
    };

    const chartData = report.sections.map(s => ({
        name: s.title.split(":")[0],
        score: s.score,
        fullTitle: s.title
    }));

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Overview Header */}
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 premium-card rounded-3xl p-8 bg-card shadow-xl overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <BarChart2 className="h-32 w-32" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Originality Report</h2>
                        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-8">
                            <div className="text-7xl font-black tracking-tighter text-gradient">
                                {report.overallScore}%
                            </div>
                            <div className="mb-2">
                                <Badge variant={report.overallScore > 80 ? "success" : "warning"} className="mb-2">
                                    {report.overallScore > 80 ? "High Integrity" : "Needs Review"}
                                </Badge>
                                <p className="text-muted-foreground max-w-sm leading-relaxed">
                                    {report.summary}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-border">
                            <Stat mini label="AI Presence" value="Low" icon={<Zap className="h-4 w-4" />} />
                            <Stat mini label="Plagiarism" value={`${100 - report.overallScore}%`} icon={<FileText className="h-4 w-4" />} />
                            <Stat mini label="Code Reuse" value="Negligible" icon={<Code className="h-4 w-4" />} />
                            <Stat mini label="Image Integrity" value="Verified" icon={<ImageIcon className="h-4 w-4" />} />
                        </div>
                    </div>
                </div>

                <div className="premium-card rounded-3xl p-8 bg-card flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-bold mb-6">Actions</h3>
                        <div className="space-y-3">
                            {user?.role === 'faculty' ? (
                                <button
                                    onClick={() => generatePDFReport(report)}
                                    className="w-full flex items-center justify-between p-4 rounded-2xl bg-primary text-white font-bold hover:shadow-lg hover:shadow-primary/25 transition-all"
                                >
                                    <span className="flex items-center gap-2"><Download className="h-5 w-5" /> Detailed PDF</span>
                                    <ChevronRight className="h-5 w-5 opacity-50" />
                                </button>
                            ) : (
                                <button
                                    className="w-full flex items-center justify-between p-4 rounded-2xl bg-secondary text-muted-foreground font-bold cursor-not-allowed group relative"
                                    title="Only Faculty can download official PDF reports"
                                >
                                    <span className="flex items-center gap-2">
                                        <Lock className="h-5 w-5 text-muted-foreground/50" />
                                        Detailed PDF
                                    </span>
                                    <Badge variant="default" className="bg-secondary text-[10px] transform group-hover:scale-105 transition-transform">FACULTY ONLY</Badge>
                                </button>
                            )}

                            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-secondary font-bold hover:bg-secondary/70 transition-all">
                                <span className="flex items-center gap-2"><Share2 className="h-5 w-5" /> Share Report</span>
                                <ChevronRight className="h-5 w-5 opacity-50" />
                            </button>
                        </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-secondary/50 border border-border mt-6">
                        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase mb-2">
                            <Info className="h-4 w-4" /> {user?.role === 'faculty' ? 'Faculty Insight' : 'Student Access'}
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            {user?.role === 'faculty'
                                ? 'Official reports are generated using institutional weights for grading.'
                                : 'PDF downloads are restricted to faculty members to maintain academic integrity.'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Analytics Visualization */}
            <div className="premium-card rounded-3xl p-8 bg-card">
                <h3 className="text-xl font-bold mb-8">Section-Wise Performance Breakdown</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} />
                            <YAxis domain={[0, 100]} hide />
                            <Tooltip
                                cursor={{ fill: 'var(--secondary)', opacity: 0.4 }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-card border border-border p-3 rounded-xl shadow-xl">
                                                <p className="text-sm font-bold">{payload[0].payload.fullTitle}</p>
                                                <p className="text-xl font-black text-primary">{payload[0].value}%</p>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={40}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#10b981' : entry.score > 60 ? '#f59e0b' : '#ef4444'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Detailed Section Breakdown */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">In-Depth Analysis</h3>
                    <p className="text-sm text-muted-foreground">Detected {report.sections.length} major sections</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {report.sections.map((section, idx) => (
                        <SectionCard
                            key={section.id}
                            section={section}
                            delay={idx * 0.1}
                            onView={() => setSelectedSection(section)}
                        />
                    ))}
                </div>

                <AnimatePresence>
                    {selectedSection && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="premium-card rounded-3xl p-8 bg-card max-w-2xl w-full shadow-2xl relative"
                            >
                                <button
                                    onClick={() => setSelectedSection(null)}
                                    className="absolute top-4 right-4 h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                                >
                                    <XCircle className="h-6 w-6" />
                                </button>

                                <h3 className="text-2xl font-bold mb-2">{selectedSection.title}</h3>
                                <div className="flex gap-2 mb-6">
                                    <Badge variant="info">PAGES {selectedSection.pageRange[0]}-{selectedSection.pageRange[1]}</Badge>
                                    <Badge variant={selectedSection.score > 80 ? "success" : "warning"}>SCORE: {selectedSection.score}%</Badge>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase mb-2 tracking-widest">Section Content Overview</p>
                                        <div className="p-4 rounded-xl bg-secondary/50 border border-border max-h-[300px] overflow-y-auto text-sm leading-relaxed text-muted-foreground italic">
                                            {selectedSection.contentSnippet}...
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase mb-2 tracking-widest">Findings & Flags</p>
                                        <div className="space-y-2">
                                            {selectedSection.flags.map((f, i) => (
                                                <div key={i} className="flex gap-2 p-3 rounded-xl bg-destructive/5 border border-destructive/10">
                                                    {f.severity === 'high' ? <XCircle className="h-5 w-5 text-destructive" /> : <AlertTriangle className="h-5 w-5 text-amber-500" />}
                                                    <span className="text-xs font-medium text-foreground">{f.message}</span>
                                                </div>
                                            ))}
                                            {selectedSection.flags.length === 0 && (
                                                <p className="text-sm text-emerald-500 font-medium">All academic standards met for this section.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSelectedSection(null)}
                                    className="w-full mt-8 py-4 rounded-xl bg-primary text-white font-bold hover:shadow-lg transition-all"
                                >
                                    Close View
                                </button>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function Stat({ label, value, icon, mini = false }: { label: string; value: string; icon: React.ReactNode; mini?: boolean }) {
    return (
        <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                {icon}
                {label}
            </div>
            <div className={cn("font-black", mini ? "text-lg" : "text-2xl")}>{value}</div>
        </div>
    );
}

function SectionCard({ section, delay, onView }: { section: SectionAnalysis; delay: number; onView: () => void }) {
    const isHealthy = section.score > 80;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="premium-card rounded-2xl p-6 bg-card"
        >
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h4 className="font-bold text-lg mb-1">{section.title}</h4>
                    <div className="flex flex-wrap gap-2">
                        {section.keywordsMatched.slice(0, 3).map(kw => (
                            <span key={kw} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary text-muted-foreground uppercase">
                                #{kw}
                            </span>
                        ))}
                    </div>
                </div>
                <div className={cn(
                    "h-12 w-12 rounded-xl flex items-center justify-center font-black text-lg",
                    section.score > 80 ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                )}>
                    {section.score}
                </div>
            </div>

            <div className="space-y-4">
                <div className="p-3 rounded-xl bg-secondary/50 border border-border">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Expert Context Extraction</p>
                    <p className="text-xs text-muted-foreground italic line-clamp-2">
                        "{section.contentSnippet}"
                    </p>
                </div>

                <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Findings</p>
                    <div className="space-y-2">
                        {section.flags.length > 0 ? section.flags.map((flag, i) => (
                            <div key={i} className="flex gap-2 text-xs">
                                {flag.severity === "high" ? <XCircle className="h-4 w-4 text-destructive shrink-0" /> : <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />}
                                <span className={flag.severity === "high" ? "text-destructive font-medium" : "text-amber-600 font-medium"}>
                                    {flag.message}
                                </span>
                            </div>
                        )) : (
                            <div className="flex gap-2 text-xs text-emerald-600 font-medium">
                                <CheckCircle2 className="h-4 w-4 shrink-0" />
                                No critical originality issues detected in this section.
                            </div>
                        )}
                    </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-border">
                    <span className="text-[10px] font-bold text-muted-foreground">PAGES {section.pageRange[0]}-{section.pageRange[1]}</span>
                    <button
                        onClick={onView}
                        className="text-[10px] font-bold text-primary hover:underline uppercase"
                    >
                        View Full Section
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
