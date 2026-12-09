import { format, isValid, parseISO } from "date-fns";

export function parsePickerDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = parseISO(value);
  return isValid(parsed) ? parsed : undefined;
}

export function formatPickerValue(date: Date, includeTime: boolean, time = "09:00"): string {
  return `${format(date, "yyyy-MM-dd")}${includeTime ? `T${time}` : ""}`;
}
