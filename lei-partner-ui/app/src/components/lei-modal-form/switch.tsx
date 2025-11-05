import React from "react";
import { cn } from "@/lib/utils";

const Switch = ({
  checked,
  onCheckedChange,
}: {
  onCheckedChange: (value: boolean) => void;
  checked: boolean;
}) => {
  return (
    <div className="relative flex flex-col   overflow-hidden min-w-max">
      <div className="flex">
        <label className="inline-flex relative items-center  cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={checked}
            readOnly
          />
          <div
            onClick={() => {
              onCheckedChange(!checked);
            }}
            className={cn(
              "w-[72px] h-9  rounded-full peer  peer-focus:ring-green-300  peer-checked:after:translate-x-full peer-checked:after:border-white after:content-['No'] after:text-[#d7d7d7] peer-checked:after:content-['Yes'] peer-checked:after:text-primary after:flex after:justify-center after:items-center after:text-[13px] after:content-center after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-[#D7D7D7] after:border after:rounded-full after:h-[32px] after:w-[34px] after:transition-all peer-checked:bg-primary ",
              checked ? "bg-primary" : "bg-[#D7D7D7]"
            )}
          ></div>
        </label>
      </div>
    </div>
  );
};

export default Switch;
