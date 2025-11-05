import { useEffect, useState } from "react";

const exceptions = ["nl", "ng", "lv", "mt"];

export const useIsSearchable = (country: string) => {
  const [isSearchable, setIsSearchable] = useState(false);

  useEffect(() => {
    setIsSearchable(!exceptions.includes(country.toLowerCase()));
  }, [country]);

  return isSearchable;
};
