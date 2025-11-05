import React, { FC, useRef, useState } from "react";
import { useLanguages } from "@/hooks/use-languages";
import { cn } from "@/lib/utils";
import { useOnClickOutside } from "usehooks-ts";

export interface LanguageProps {}

const Country: FC<LanguageProps> = () => {
  const { countryData, selectedCountry, changeSelectedCountry } = useLanguages();
  const [open, setOpen] = useState<boolean>(false);
  const langRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(langRef, () => setOpen(false));

  return (
    <div className="relative max-[1100px]:hidden" ref={langRef}>
      {/* Button that shows currently selected country */}
      <button
        onClick={() => setOpen((prevState) => !prevState)}
        className={cn(
          "bg-dark h-14 py-5 items-center w-[280px] justify-center flex trans hover:bg-primary gap-2 duration-0",
          open
            ? "rounded-b-[0px] rounded-t-[20px] border-b border-b-white bg-primary"
            : "rounded-full"
        )}
        style={{ borderRadius: open ? "29px 29px 0 0" : "29px" }}
      >
        <p className="text-white">
          {countryData?.find((el) => el.code === selectedCountry)?.name}
        </p>

        {selectedCountry && (
          <img
            src={`/flags/${selectedCountry?.toLowerCase()}.svg`}
            alt={selectedCountry as string}
            className="object-cover"
            width={24}
            height={16}
          />
        )}
      </button>

      {/* Dropdown list with all countries */}
      {open && (
        <div className="absolute flex-col flex bg-dark text-white w-full rounded-b-[20px]">
          {countryData
            ?.filter((el) => el.code !== selectedCountry)
            .map((country) => (
              <div
                className="p-4 text-center cursor-pointer trans hover:bg-primary last:rounded-b-[20px] flex gap-2 items-center justify-center"
                key={country.id}
                onClick={() => {
                  // 👇 When you select new country:
                  changeSelectedCountry(country.code); // updates country + language + locale
                  setOpen(false); // closes dropdown
                }}
              >
                <div>{country.name}</div>
                <img
                  src={`/flags/${country.code.toLowerCase()}.svg`}
                  alt={country.id}
                  className="object-cover h-4"
                />
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default Country;
