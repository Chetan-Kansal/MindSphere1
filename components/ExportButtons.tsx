"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useTheme } from "@/lib/ThemeContext";

export default function ExportButtons({
  targetId,
  filenameHint,
}: {
  targetId: string;
  filenameHint?: string;
}) {
  const { theme } = useTheme();

  const exportPNG = async () => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: null });
    const dataURL = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataURL;
    a.download = `${filenameHint || "flowmind"}.png`;
    a.click();
  };

  const exportPDF = async () => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const bgColor = theme === "dark" ? "#000000" : "#ffffff";
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: bgColor });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "l", unit: "pt", format: [canvas.width, canvas.height] });
    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save(`${filenameHint || "flowmind"}.pdf`);
  };

  const buttonBaseClass = "rounded-lg px-4 py-2.5 text-sm font-semibold transition-all shadow-md hover:shadow-lg";
  const pngButtonClass = theme === "dark"
    ? "bg-slate-700 hover:bg-slate-600 text-white"
    : "bg-slate-800 text-white hover:bg-slate-700";
  const pdfButtonClass = theme === "dark"
    ? "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white"
    : "bg-indigo-600 text-white hover:bg-indigo-500";

  return (
    <div className="mb-3 flex items-center gap-3">
      <button 
        onClick={exportPNG} 
        className={`${buttonBaseClass} ${pngButtonClass}`}
      >
        📥 Export PNG
      </button>
      <button 
        onClick={exportPDF} 
        className={`${buttonBaseClass} ${pdfButtonClass}`}
      >
        📄 Export PDF
      </button>
    </div>
  );
}
