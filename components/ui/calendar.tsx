"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, getDefaultClassNames, type DropdownProps } from "react-day-picker";
import { buttonVariants } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/utils/cn";

function CalendarDropdown({ options, value, onChange, disabled, "aria-label": label }: DropdownProps) {
  return (
    <Select value={String(value)} disabled={disabled} onValueChange={(next) => onChange?.({ target: { value: next } } as React.ChangeEvent<HTMLSelectElement>)}>
      <SelectTrigger aria-label={label} className="h-8 w-auto gap-2 border-0 bg-transparent px-2 shadow-none">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options?.map((option) => <SelectItem key={option.value} value={String(option.value)} disabled={option.disabled}>{option.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

function Calendar({ className, classNames, showOutsideDays = true, captionLayout = "dropdown", components, ...props }: React.ComponentProps<typeof DayPicker>) {
  const defaults = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      className={cn("rounded-lg bg-popover p-3 text-popover-foreground [--rdp-accent-color:var(--primary)] [--rdp-day-height:2.25rem] [--rdp-day-width:2.25rem] [--rdp-day_button-height:2.25rem] [--rdp-day_button-width:2.25rem]", className)}
      classNames={{
        ...defaults,
        root: cn(defaults.root, "w-fit"),
        button_previous: cn(defaults.button_previous, buttonVariants({ variant: "ghost", size: "icon-sm" })),
        button_next: cn(defaults.button_next, buttonVariants({ variant: "ghost", size: "icon-sm" })),
        dropdowns: "flex items-center gap-1",
        month_caption: cn(defaults.month_caption, "pr-16"),
        weekday: cn(defaults.weekday, "text-xs font-normal text-muted-foreground"),
        day_button: cn(defaults.day_button, "rounded-md text-sm font-normal hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring"),
        selected: "[&>button]:border-0 [&>button]:bg-primary [&>button]:text-primary-foreground",
        today: "[&>button]:font-semibold [&>button]:underline [&>button]:underline-offset-4",
        outside: "text-muted-foreground opacity-50",
        disabled: "pointer-events-none opacity-30",
        ...classNames,
      }}
      components={{
        Dropdown: CalendarDropdown,
        Chevron: ({ orientation }) => orientation === "left" ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />,
        ...components,
      }}
      {...props}
    />
  );
}

export { Calendar };
