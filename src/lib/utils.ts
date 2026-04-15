import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: "UGX" | "USDT"): string {
  if (currency === "UGX") {
    return `UGX ${amount.toLocaleString("en-UG")}`;
  }
  return `${amount.toFixed(2)} USDT`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
