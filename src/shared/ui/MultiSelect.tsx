"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { ChevronDown, X } from "lucide-react";

import { cn } from "cn";
import { Checkbox } from "@/shared/ui/checkbox";

export type MultiSelectOption = {
  label: string;
  value: string;
};

type MultiSelectProps = {
  options: MultiSelectOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
};

function MultiSelect({
  options,
  value,
  onValueChange,
  placeholder = "Select options...",
  className,
  disabled = false,
}: MultiSelectProps) {
  const selectedOptions = options.filter((option) =>
    value.includes(option.value),
  );

  function handleSelect(optionValue: string, checked: boolean) {
    if (checked) {
      onValueChange([...value, optionValue]);
      return;
    }

    onValueChange(value.filter((item) => item !== optionValue));
  }

  function handleRemove(optionValue: string) {
    onValueChange(value.filter((item) => item !== optionValue));
  }

  return (
    <Popover.Root>
      <Popover.Trigger
        disabled={disabled}
        className={cn(
          "flex min-h-10 w-full items-center justify-between gap-2 rounded-4xl border border-input bg-input/30 px-3 py-2 text-sm outline-none transition-colors hover\:bg-input/50 focus-visible\:border-ring focus-visible\:ring-[3px] focus-visible\:ring-ring/50 disabled\:cursor-not-allowed disabled\:opacity-50",
          className,
        )}
      >
        <span className="flex flex-1 flex-wrap items-center gap-1.5 text-left">
          {selectedOptions.length > 0 ? (
            selectedOptions.map((option) => (
              <span
                key={option.value}
                className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs"
              >
                {option.label}

                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Remove ${option.label}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleRemove(option.value);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      event.stopPropagation();
                      handleRemove(option.value);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <X className="size-3" />
                </span>
              </span>
            ))
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </span>

        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={6} className="z-50">
          <Popover.Popup className="max-h-60 w-(--anchor-width) min-w-48 overflow-y-auto rounded-2xl border bg-popover p-2 text-popover-foreground shadow-xl outline-none">
            {options.length > 0 ? (
              <div className="flex flex-col gap-1">
                {options.map((option) => {
                  const isSelected = value.includes(option.value);

                  return (
                    <label
                      key={option.value}
                      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-accent"
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) =>
                          handleSelect(option.value, checked === true)
                        }
                      />

                      <span>{option.label}</span>
                    </label>
                  );
                })}
              </div>
            ) : (
              <p className="px-3 py-2 text-sm text-muted-foreground">
                No options available.
              </p>
            )}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export { MultiSelect };
