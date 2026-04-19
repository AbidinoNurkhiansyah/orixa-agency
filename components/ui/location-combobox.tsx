"use client";

import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LocationComboboxProps {
  value: string;
  onChange: (value: string) => void;
  options: { code: string; name: string }[];
  placeholder: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
}

export function LocationCombobox({
  value,
  onChange,
  options = [],
  placeholder,
  searchPlaceholder = "Cari...",
  disabled = false,
  isLoading = false,
}: LocationComboboxProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full justify-between rounded-xl h-10 text-xs bg-slate-50/50 dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm font-normal hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-all",
            !value && "text-muted-foreground",
          )}
        >
          <span className="truncate">
            {isLoading ? "Loading..." : value || placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] p-0 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden"
        align="start"
      >
        <Command className="bg-transparent">
          <CommandInput placeholder={searchPlaceholder} className="h-10 text-xs border-none focus:ring-0" />
          <CommandList className="max-h-[280px] scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
            <CommandEmpty className="py-6 text-center text-sm text-slate-500">Tidak ditemukan.</CommandEmpty>
            <CommandGroup className="p-1.5">
              {options.map((item) => (
                <CommandItem
                  key={item.code}
                  value={item.name}
                  onSelect={(currentValue) => {
                    onChange(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 data-[selected=true]:bg-slate-100 dark:data-[selected=true]:bg-slate-800 transition-colors"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4 text-emerald-500",
                      value === item.name ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {item.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
