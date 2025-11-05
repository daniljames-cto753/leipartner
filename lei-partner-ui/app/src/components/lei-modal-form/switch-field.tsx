import React, { FC } from "react";
import { cn } from "@/lib/utils";
import Switch from "@/components/lei-modal-form/switch";

export interface SwitchFieldProps {
  label: string;
  checked: boolean;
  onCheckedChange(value: boolean): void;
  className?: string;
  labelClassName?: string;
}

const SwitchField: FC<SwitchFieldProps> = ({
  label,
  checked,
  onCheckedChange,
  className,
  labelClassName,
}) => {
  return (
    <div
      className={cn(
        "flex min-h-[58px] px-6 w-full border border-[#D7D7D7] rounded-[12px] items-center justify-between hover:border-primary trans gap-4 sm:gap-10 py-3",
        className,
      )}
    >
      <p
        className={cn(
          "font-medium text-dark max-sm:text-[14px]",
          labelClassName,
        )}
      >
        {label}
      </p>
      <Switch onCheckedChange={onCheckedChange} checked={checked} />
    </div>
  );
};

export default SwitchField;
