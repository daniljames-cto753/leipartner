import { useEffect } from "react";

export function useEscClick(callback: () => void) {
  useEffect(() => {
    function handleEscClick(event: KeyboardEvent) {
      if (event.key === "Escape") {
        callback();
      }
    }

    document.addEventListener("keydown", handleEscClick, false);

    return () => {
      document.removeEventListener("keydown", handleEscClick, false);
    };
  }, []);
}
