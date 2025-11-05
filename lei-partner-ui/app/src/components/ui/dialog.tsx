import { HTMLProps, ReactNode, useEffect, useRef } from "react";
import { ExitIcon } from "../icons";
import { useOnClickOutside } from "usehooks-ts";
import { twMerge } from "tailwind-merge";

export interface DialogProps {
  children: ReactNode;
  close: () => void;
  clickOutside?: boolean;
  className?: string;
}

export default function Dialog({
  children,
  close,
  clickOutside = true,
  className,
}: DialogProps) {
  const ref = useRef<any>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    // Prevent background scroll without causing layout shift
    const scrollbarWidth = typeof window !== 'undefined'
      ? window.innerWidth - document.documentElement.clientWidth
      : 0;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow || "auto";
      document.body.style.paddingRight = previousPaddingRight || "";
    };
  }, []);

  useOnClickOutside(ref, clickOutside ? close : () => {});

  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-black/25 z-[9999] px-4">
      <div
        ref={ref}
        className={twMerge(
          "relative rounded-[16px] bg-white py-[24px] px-[24px] max-w-[90vw]",
          className
        )}
      >
        <button
          onClick={close}
          className="absolute top-3 right-3 p-2 bg-primary rounded-full"
        >
          <ExitIcon />
        </button>

        <div>{children}</div>
      </div>
    </div>
  );
}
