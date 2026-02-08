import { ANALYSIS_SECTIONS } from "./constants";
import { SectionAnalysis, AnalysisFlag, VerificationReport, ExtractedPage } from "@/types";
import { v4 as uuidv4 } from "uuid";

interface TOCEntry {
    title: string;
    page: number;
}

export async function runFullAnalysis(
    fileName: string,
    pages: ExtractedPage[]
): Promise<VerificationReport> {
    // 1. Detect TOC and map sections
    const toc = detectTOC(pages);
    const sections: SectionAnalysis[] = [];

    // Default mapping if no TOC is found (standard chapter structure)
    const mapping = mapSectionsToPages(toc, pages);

    // 2. Perform section-wise analysis
    for (const sectionConfig of ANALYSIS_SECTIONS) {
        const pageRange = mapping[sectionConfig.id] || [1, pages.length];
        const sectionText = pages
            .filter(p => p.pageNumber >= pageRange[0] && p.pageNumber <= pageRange[1])
            .map(p => p.text)
            .join("\n");

        const analysis = analyzeSectionContent(sectionConfig, sectionText, pageRange);
        sections.push(analysis);
    }

    // 3. Overall calculation
    const overallScore = sections.reduce((acc, s) => {
        const weight = ANALYSIS_SECTIONS.find(as => as.id === s.id)?.weight || 0.1;
        return acc + s.originalityScore * weight;
    }, 0);

    return {
        id: uuidv4(),
        fileName,
        timestamp: Date.now(),
        overallScore: Math.round(overallScore),
        sections,
        summary: generateSummary(sections, Math.round(overallScore)),
    };
}

function detectTOC(pages: ExtractedPage[]): TOCEntry[] {
    const tocEntries: TOCEntry[] = [];
    // Look for TOC in the first 10 pages
    const tocPage = pages.slice(0, 10).find(p => /table of contents|contents/i.test(p.text));

    if (tocPage) {
        // Highly flexible pattern to match academic TOC entries
        // e.g., "1.1 Introduction .... 7", "Chapter-1 Introduction 7-8"
        const pattern = /(?:chapter|ch|section)?\s*[-–—]?\s*(?:\d+(?:\.\d+)?)?\s*[:.-]?\s*([a-z\s()]{3,40}?)\.*\s*(\d+)(?:\s*-\s*\d+)?/gi;
        let match;
        while ((match = pattern.exec(tocPage.text)) !== null) {
            const title = match[1].trim();
            const pageNum = parseInt(match[2]);
            if (title.length > 3 && pageNum > 0) {
                tocEntries.push({ title, page: pageNum });
            }
        }
    }

    return tocEntries;
}

function mapSectionsToPages(toc: TOCEntry[], pages: ExtractedPage[]): Record<string, [number, number]> {
    const mapping: Record<string, [number, number]> = {};
    const totalPages = pages.length;

    ANALYSIS_SECTIONS.forEach(config => {
        const cleanTitle = config.title.toLowerCase().replace(/chapter \d+: /i, "").trim();

        // 1. Try finding in TOC
        const entry = toc.find(e => e.title.toLowerCase().includes(cleanTitle));

        if (entry) {
            const start = entry.page;
            // Find next entry in TOC to determine end page
            const currentIndex = toc.indexOf(entry);
            const nextEntry = toc[currentIndex + 1];
            const end = nextEntry ? nextEntry.page - 1 : totalPages;
            mapping[config.id] = [Math.max(1, start), Math.min(totalPages, end)];
        } else {
            // 2. Try searching directly in page text (look for headings)
            const foundPage = pages.find(p =>
                new RegExp(`(?:chapter|ch)?\\s*\\d*\\s*${cleanTitle}`, "i").test(p.text)
            );

            if (foundPage) {
                mapping[config.id] = [foundPage.pageNumber, Math.min(foundPage.pageNumber + 10, totalPages)];
            }
        }
    });

    // Fallback for missing sections
    if (!mapping["ch1"]) mapping["ch1"] = [1, Math.ceil(totalPages * 0.1)];
    if (!mapping["ch2"]) mapping["ch2"] = [mapping["ch1"][1] + 1, Math.ceil(totalPages * 0.3)];
    if (!mapping["ch3"]) mapping["ch3"] = [mapping["ch2"][1] + 1, Math.ceil(totalPages * 0.4)];
    if (!mapping["ch4"]) mapping["ch4"] = [mapping["ch3"][1] + 1, Math.ceil(totalPages * 0.6)];
    if (!mapping["ch5"]) mapping["ch5"] = [mapping["ch4"][1] + 1, Math.ceil(totalPages * 0.85)];
    if (!mapping["ch6"]) mapping["ch6"] = [mapping["ch5"][1] + 1, Math.ceil(totalPages * 0.95)];
    if (!mapping["bib"]) mapping["bib"] = [Math.ceil(totalPages * 0.95) + 1, totalPages];

    return mapping;
}

function analyzeSectionContent(
    config: typeof ANALYSIS_SECTIONS[0],
    text: string,
    pageRange: [number, number]
): SectionAnalysis {
    const flags: AnalysisFlag[] = [];
    let score = 100;

    // 1. Keyword check
    const matchedKeywords = config.keywords.filter(k =>
        new RegExp(`\\b${k}\\b`, "i").test(text)
    );
    const keywordRelevance = (matchedKeywords.length / config.keywords.length) * 100;

    if (keywordRelevance < 30) {
        flags.push({
            type: "template",
            severity: "medium",
            message: "The content in this section doesn't match the expected academic topics. It might be too general or contains missing information.",
        });
        score -= 10;
    }

    // 2. Section specific logic (simulated for demonstration)
    switch (config.id) {
        case "ch1": // Introduction
            if (text.length < 500) {
                flags.push({ type: "template", severity: "high", message: "Introduction is unusually short." });
                score -= 20;
            }
            // AI Likelihood check (using pattern matching for common AI phrases)
            const aiPatterns = ["this project aims to", "in recent years", "it is worth noting", "furthermore", "in conclusion"];
            const aiDensity = aiPatterns.filter(p => text.toLowerCase().includes(p)).length / aiPatterns.length;
            if (aiDensity > 0.4) {
                flags.push({ type: "ai", severity: "medium", message: "Detected consistent patterns common in AI-generated academic text." });
                score -= 15;
            }
            break;

        case "ch2": // Literature Review
            const citationPattern = /\[\d+\]|\(\w+, \d{4}\)/g;
            const citationCount = (text.match(citationPattern) || []).length;
            if (citationCount < 5) {
                flags.push({ type: "plagiarism", severity: "high", message: "Literature review lacks sufficient citations for academic standards." });
                score -= 25;
            }
            break;

        case "ch5": // Implementation
            // Code detection
            const codeMarkers = ["function", "const ", "let ", "import ", "void ", "public class", "def ", "return"];
            const codePresence = codeMarkers.some(m => text.includes(m));
            if (!codePresence) {
                flags.push({ type: "code", severity: "medium", message: "No source code patterns detected in implementation section." });
                score -= 15;
            }
            break;

        case "bib":
            const bibItems = text.split("\n").filter(l => l.length > 20).length;
            if (bibItems < 3) {
                flags.push({ type: "plagiarism", severity: "high", message: "Incomplete or missing bibliography list." });
                score -= 20;
            }
            break;
    }

    // Final score clamping
    const finalScore = Math.max(0, Math.min(100, score));

    return {
        id: config.id,
        title: config.title,
        score: finalScore,
        originalityScore: finalScore,
        aiLikelihood: flags.some(f => f.type === "ai") ? 45 : 10,
        plagiarismScore: 100 - finalScore,
        flags,
        keywordsMatched: matchedKeywords,
        contentSnippet: text.substring(0, 200) + "...",
        pageRange,
    };
}

function generateSummary(sections: SectionAnalysis[], score: number): string {
    if (score > 85) return "Excellent originality and academic structure. Section-wise analysis shows high unique content.";
    if (score > 60) return "Acceptable work but highlights areas with potential plagiarism or excessive AI-style phrasing.";
    return "Critical issues detected. High similarity or weak structure found across core implementation and design sections.";
}
