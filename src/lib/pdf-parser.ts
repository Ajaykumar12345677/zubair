
export interface ExtractedPage {
    pageNumber: number;
    text: string;
}

export async function extractTextFromPDF(file: File): Promise<ExtractedPage[]> {
    const pdfjsLib = await import("pdfjs-dist");
    
    // PDF.js v5+ requires .mjs worker when using ESM
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version || "5.4.530"}/build/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const numPages = pdf.numPages;
    const pages: ExtractedPage[] = [];

    for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const text = content.items.map((item: any) => item.str).join(" ");
        pages.push({ pageNumber: i, text });
    }

    return pages;
}
