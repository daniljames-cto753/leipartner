import React, { FC } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";

export interface YesNoFieldProps {
  label: string;
  value: boolean | null; // `true` for "Yes", `false` for "No", `null` for no selection
  onChange(value: boolean | null): void; // Callback for when the value changes
  className?: string;
  labelClassName?: string;
  error?: string;
}

const YesNoField: FC<YesNoFieldProps> = ({
  label,
  value,
  onChange,
  className,
  labelClassName,
  error,
}) => {
  const { t } = useTranslation();
  return (
    <div
      className={cn(
        "flex min-h-[58px] px-6 w-full border border-[#D7D7D7] rounded-[12px] items-center justify-between hover:border-primary trans gap-4 sm:gap-10 py-3",
        className
      )}
    >
      <p
        className={cn(
          "font-medium text-dark max-sm:text-[14px]",
          labelClassName
        )}
      >
        {label}
      </p>
      <div className="flex items-center gap-4">
        <div className={"flex gap-2 items-center min-w-max"}>
          <input
            type="radio"
            name={label + "yes"}
            id={label + "yes-option"}
            checked={value === true}
            onChange={() => onChange(true)}
            className={`w-5 h-5 ${
              !!error ? "accent-red-600" : "accent-green-600"
            }`}
          />
          <label
            htmlFor="yes-option"
            className={`${
              !!error ? "text-red-600" : "text-dark"
            } max-sm:text-[14px]`}
          >
            {t("yes")}
          </label>
        </div>
        <div className={"flex gap-2 items-center min-w-max"}>
          <input
            type="radio"
            name={label + "no"}
            id={label + "no-option"}
            checked={value === false}
            onChange={() => onChange(false)}
            className={`w-5 h-5 ${
              !!error ? "accent-red-600" : "accent-green-600"
            }`}
          />
          <label
            htmlFor="no-option"
            className={`${
              !!error ? "text-red-600" : "text-dark"
            } max-sm:text-[14px]`}
          >
            {t("no")}
          </label>
        </div>
      </div>
    </div>
  );
};

export default YesNoField;
