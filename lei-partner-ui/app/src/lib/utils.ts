import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatDistance } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function durationCalculator(date: string) {
  const formatFunction = (value: number, unit: string, suffix: string) => {
    const abbreviations: { [key: string]: string } = {
      second: "s",
      minute: "min",
      hour: "hr.",
      hours: "hr.",
      day: "day",
      month: "mo.",
      months: "mo.",
      year: "yr.",
      minutes: "min.",
      days: "days",
      years: "yr.",
    };

    return value + " " + abbreviations[unit];
  };

  const duration: string = formatDistance(
    date ? new Date(date) : new Date(),
    new Date(),
    { addSuffix: true }
  )
    .replace(/about /i, "")
    .replace(/(\d+)\s(\w+)\sago/, (match: any, value: any, unit: any) =>
      formatFunction(parseInt(value), unit, "ago")
    );

  return duration + (duration !== "less than a minute ago" ? " ago" : "");
}

export function isBoolean(value: any) {
  return typeof value === "boolean";
}

export function isBooleanAndTrue(value: any) {
  return isBoolean(value) && !!value;
}

export const hashEmailSHA256 = async (email: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(email.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};
