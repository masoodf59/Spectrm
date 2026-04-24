import { cn, cls } from "./cn";
import { format } from "date-fns";

/**
 * @deprecated Use `cn` from '@/utils/cn' instead for better Tailwind class merging
 * This function is kept for backward compatibility
 */
export const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

// Re-export cn and cls for convenience
export { cn, cls };

// utils/formatTime.ts

interface FormatTimeOptions {
  isoTime?: string; // ISO time string from API
  toLowerCase?: boolean; // Convert AM/PM to am/pm
  fallback?: string; // Value to return if isoTime is invalid
}

export const formattedTime = ({
  isoTime,
  toLowerCase = true,
  fallback = "",
}: FormatTimeOptions): string => {
  if (!isoTime) return fallback;

  try {
    const date = new Date(isoTime);

    if (isNaN(date.getTime())) return fallback;

    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const formatted = date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: userTimeZone,
    });

    return toLowerCase ? formatted.toLowerCase() : formatted;
  } catch (error) {
    console.error("Error formatting time:", error);
    return fallback;
  }
};

export const convertLocalTimeToTimezone = (
  isoTime: string,
  targetTimeZone: string,
): string => {
  if (!isoTime || !targetTimeZone) return "";

  const date = new Date(isoTime);

  const formatter = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: targetTimeZone,
  });

  return formatter.format(date); // e.g., "06:00 AM" or "02:00 PM"
};
