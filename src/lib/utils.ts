import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export function getSectionWeight(sectionTitle: string): number {
  const title = sectionTitle.toLowerCase();
  if (title.includes("introduction")) return 15;
  if (title.includes("literature review") || title.includes("review of literature")) return 20;
  if (title.includes("system requirements")) return 5;
  if (title.includes("system design")) return 15;
  if (title.includes("implementation")) return 30;
  if (title.includes("summary") || title.includes("conclusion")) return 5;
  if (title.includes("results")) return 5;
  if (title.includes("bibliography")) return 5;
  return 10;
}
