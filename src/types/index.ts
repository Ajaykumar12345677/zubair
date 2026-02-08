export interface SectionAnalysis {
    id: string;
    title: string;
    score: number; // 0 to 100
    originalityScore: number;
    aiLikelihood: number;
    plagiarismScore: number;
    flags: AnalysisFlag[];
    keywordsMatched: string[];
    contentSnippet: string;
    pageRange: [number, number];
}

export interface AnalysisFlag {
    type: "plagiarism" | "ai" | "template" | "image" | "code";
    severity: "low" | "medium" | "high";
    message: string;
    location?: string; // page number or snippet
}

export interface VerificationReport {
    id: string;
    fileName: string;
    timestamp: number;
    overallScore: number;
    sections: SectionAnalysis[];
    summary: string;
    studentName?: string;
    studentId?: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: "student" | "faculty";
}

export interface ExtractedPage {
    pageNumber: number;
    text: string;
}
