"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, formatBytes } from "@/lib/utils";

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
    isAnalyzing: boolean;
}

export function FileUploader({ onFileSelect, isAnalyzing }: FileUploaderProps) {
    const [file, setFile] = useState<File | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            setFile(acceptedFiles[0]);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { "application/pdf": [".pdf"] },
        multiple: false,
        disabled: isAnalyzing,
    });

    const handleStart = () => {
        if (file) onFileSelect(file);
    };

    return (
        <div className="w-full">
            {!file ? (
                <div
                    {...getRootProps()}
                    className={cn(
                        "relative group overflow-hidden border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer",
                        isDragActive ? "border-primary bg-primary/5 scale-[0.99]" : "border-border hover:border-primary/50 hover:bg-secondary/50"
                    )}
                >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-20 w-20 rounded-2xl bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <Upload className="h-10 w-10 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">Upload Project Report</h3>
                            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                                Drag and drop your academic PDF here, or click to browse. (Max 50MB)
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="premium-card rounded-3xl p-8 bg-card"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <FileText className="h-8 w-8" />
                            </div>
                            <div className="text-left">
                                <p className="text-lg font-bold truncate max-w-[200px] md:max-w-md">{file.name}</p>
                                <p className="text-sm text-muted-foreground">{formatBytes(file.size)} • PDF Document</p>
                            </div>
                        </div>
                        {!isAnalyzing && (
                            <button
                                onClick={() => setFile(null)}
                                className="text-sm font-medium text-destructive hover:underline"
                            >
                                Change File
                            </button>
                        )}
                    </div>

                    <button
                        onClick={handleStart}
                        disabled={isAnalyzing}
                        className={cn(
                            "w-full h-14 rounded-xl font-bold flex items-center justify-center gap-3 transition-all",
                            isAnalyzing
                                ? "bg-secondary text-muted-foreground cursor-not-allowed"
                                : "bg-gradient text-white hover:opacity-90 active:scale-[0.99]"
                        )}
                    >
                        {isAnalyzing ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Analyzing Section by Section...
                            </>
                        ) : (
                            <>
                                <CheckCircle2 className="h-5 w-5" />
                                Start Full Verification
                            </>
                        )}
                    </button>
                </motion.div>
            )}

            {isAnalyzing && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-3"
                >
                    <AlertCircle className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-700/80">
                        <p className="font-bold">Did you know?</p>
                        <p>Our engine is currently mapping your Table of Contents to optimize analysis for each chapter.</p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
