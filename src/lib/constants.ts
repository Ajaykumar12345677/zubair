export const ANALYSIS_SECTIONS = [
    {
        id: "ch1",
        title: "Chapter 1: Introduction",
        keywords: ["problem", "objective", "scope", "methodology", "motivation", "purpose"],
        weight: 0.15,
        checks: ["Plagiarism", "Generic Content", "AI Likelihood", "Keyword Relevance"],
    },
    {
        id: "ch2",
        title: "Chapter 2: Review of Literature",
        keywords: ["existing", "platform", "previous", "research", "comparison", "literature", "state-of-the-art"],
        weight: 0.20,
        checks: ["Citation Detection", "Source Repetition", "Paraphrase Similarity"],
    },
    {
        id: "ch3",
        title: "Chapter 3: System Requirements",
        keywords: ["hardware", "software", "minimum", "recommended", "os", "ram", "storage", "dependency"],
        weight: 0.05,
        checks: ["Template Reuse", "Duplicate Structure"],
    },
    {
        id: "ch4",
        title: "Chapter 4: System Design",
        keywords: ["architecture", "workflow", "diagram", "module", "component", "interface", "uml", "flowchart"],
        weight: 0.15,
        checks: ["Diagram Reuse", "Flow Similarity", "Originality"],
    },
    {
        id: "ch5",
        title: "Chapter 5: Implementation",
        keywords: ["algorithm", "code", "function", "module", "class", "database", "api", "frontend", "backend"],
        weight: 0.30,
        checks: ["Code Similarity", "Logic Matching", "Pattern Detection", "Internet Heuristics"],
    },
    {
        id: "ch6",
        title: "Chapter 6: Results & Summary",
        keywords: ["execution", "output", "screenshot", "testing", "evaluation", "conclusion", "future work"],
        weight: 0.10,
        checks: ["Fabricated Patterns", "Screenshot Reuse", "Consistency"],
    },
    {
        id: "bib",
        title: "Bibliography",
        keywords: ["references", "citation", "author", "journal", "published", "year", "url"],
        weight: 0.05,
        checks: ["Fake Citations", "List Reuse", "In-text Matching"],
    },
];

export const APP_CONFIG = {
    name: "TrustVerify Engine",
    description: "Advanced TOC-Aware Academic Verification System",
    roles: ["Student", "Faculty"],
};
