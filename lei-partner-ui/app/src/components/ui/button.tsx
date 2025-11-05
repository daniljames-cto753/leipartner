import React, { FC, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { ChevronRight } from "@/assets/icons";

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  label: string;
  className?: string;
}

const Button: FC<ButtonProps> = ({ label, className, ...props }) => {
  return (
    <button
      className={cn(
        "h-[60px] border border-borderGray hover:border-dark group p-2 rounded-full flex items-center gap-2 trans",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "h-11 w-11 min-w-[44px] min-h-[44px] group-hover:bg-primary bg-dark flex items-center justify-center trans rounded-full",
        )}
      >
        <ChevronRight />
      </div>
      <p className={"font-medium text-16 leading-[19.3px]"}>{label}</p>
    </button>
  );
};

export default Button;
