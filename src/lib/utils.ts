import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, locale = "en"): string {
  if (locale === "fa" || locale === "ps") {
    return new Intl.NumberFormat("en-US").format(price) + " ؋";
  }
  return "$" + new Intl.NumberFormat("en-US").format(price);
}

export function generateWhatsAppLink(
  phone: string,
  message: string
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encoded}`;
}
