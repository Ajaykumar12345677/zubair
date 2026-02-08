import { VerificationReport } from "@/types";

export async function generatePDFReport(report: VerificationReport) {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const margin = 20;
    let y = margin;

    // Header
    doc.setFillColor(99, 102, 241);
    doc.rect(0, 0, 210, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("TrustVerify Engine", margin, 25);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Official Integrity Verification Report", margin, 32);

    y = 55;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(18);
    doc.text(`Report for: ${report.fileName}`, margin, y);

    y += 10;
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date(report.timestamp).toLocaleString()}`, margin, y);

    y += 15;
    doc.setFillColor(241, 245, 259);
    doc.roundedRect(margin, y, 170, 30, 3, 3, "F");

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Overall Originality Score", margin + 10, y + 12);

    doc.setFontSize(32);
    doc.setTextColor(99, 102, 241);
    doc.text(`${report.overallScore}%`, margin + 140, y + 20);

    y += 45;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(16);
    doc.text("Section-wise Summary", margin, y);

    y += 10;
    doc.line(margin, y, 190, y);

    y += 10;
    doc.setFontSize(10);

    report.sections.forEach((section) => {
        if (y > 270) {
            doc.addPage();
            y = margin;
        }

        doc.setFont("helvetica", "bold");
        doc.text(section.title, margin, y);
        doc.text(`${section.score}%`, 180, y, { align: "right" });

        y += 7;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100, 116, 139);

        const flags = section.flags.map(f => `• ${f.message}`).join(" ");
        const splitFlags = doc.splitTextToSize(flags || "No issues detected.", 160);
        doc.text(splitFlags, margin + 5, y);

        y += (splitFlags.length * 5) + 5;
        doc.setTextColor(15, 23, 42);
    });

    y += 20;
    if (y > 270) {
        doc.addPage();
        y = margin;
    }

    doc.setFillColor(248, 250, 252);
    doc.rect(margin, y, 170, 40, "F");
    doc.setFont("helvetica", "bold");
    doc.text("Final Conclusion", margin + 5, y + 10);
    doc.setFont("helvetica", "normal");
    const summary = doc.splitTextToSize(report.summary, 160);
    doc.text(summary, margin + 5, y + 20);

    doc.save(`TrustVerify_Report_${report.fileName.replace(".pdf", "")}.pdf`);
}
