"use client";

import { useState, type ComponentProps } from "react";
import { CalendarIcon } from "lucide-react";
import { enUS, fr } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/lib/i18n/i18n-context";
import { formatPickerValue, parsePickerDate } from "@/lib/date-picker";
import { cn } from "@/utils/cn";

type DatePickerProps = Pick<ComponentProps<"button">, "id" | "className" | "disabled" | "aria-label" | "aria-describedby" | "aria-invalid"> & {
  value: string;
  onValueChange: (value: string) => void;
  min?: string;
  max?: string;
  includeTime?: boolean;
  clearable?: boolean;
};

export function DatePicker({ value, onValueChange, min, max, includeTime = false, clearable = true, className, ...props }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const { t, locale } = useI18n();
  const selected = parsePickerDate(value);
  const minimum = parsePickerDate(min);
  const maximum = parsePickerDate(max);
  const time = value.split("T")[1]?.slice(0, 5) || "09:00";
  const [hours, minutes] = time.split(":");
  const label = selected ? new Intl.DateTimeFormat(locale === "rw" ? "rw-RW" : locale, {
    dateStyle: "medium",
    ...(includeTime ? { timeStyle: "short" as const } : {}),
  }).format(selected) : t("common.selectDate");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button {...props} type="button" variant="outline" className={cn("h-10 w-full justify-start gap-2 rounded-lg border-input bg-background px-3 text-left text-sm font-normal shadow-none", !selected && "text-muted-foreground", className)}>
          <CalendarIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected}
          locale={locale === "fr" ? fr : enUS}
          startMonth={minimum || new Date(1900, 0)}
          endMonth={maximum || new Date(new Date().getFullYear() + 20, 11)}
          disabled={[...(minimum ? [{ before: minimum }] : []), ...(maximum ? [{ after: maximum }] : [])]}
          autoFocus
          onSelect={(date) => {
            if (!date) return;
            onValueChange(formatPickerValue(date, includeTime, time));
            if (!includeTime) setOpen(false);
          }}
        />
        {includeTime && selected ? (
          <div className="flex items-center gap-2 border-t border-border px-3 py-3">
            <Select value={hours} onValueChange={(next) => onValueChange(formatPickerValue(selected, true, `${next}:${minutes}`))}>
              <SelectTrigger aria-label={t("common.hour")} className="h-9 w-24"><SelectValue /></SelectTrigger>
              <SelectContent>{Array.from({ length: 24 }, (_, index) => String(index).padStart(2, "0")).map((hour) => <SelectItem key={hour} value={hour}>{hour}</SelectItem>)}</SelectContent>
            </Select>
            <span aria-hidden>:</span>
            <Select value={minutes} onValueChange={(next) => onValueChange(formatPickerValue(selected, true, `${hours}:${next}`))}>
              <SelectTrigger aria-label={t("common.minute")} className="h-9 w-24"><SelectValue /></SelectTrigger>
              <SelectContent>{Array.from({ length: 60 }, (_, index) => String(index).padStart(2, "0")).map((minute) => <SelectItem key={minute} value={minute}>{minute}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3 border-t border-border p-2">
          {clearable ? <Button type="button" variant="ghost" size="sm" disabled={!selected} onClick={() => { onValueChange(""); setOpen(false); }}>{t("common.clear")}</Button> : <span />}
          <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>{t("common.done")}</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
