"use client";
import { useEffect, useState } from "react";
import { FaGlobe, FaChevronDown } from "react-icons/fa";

const eg = "/footer/eg.png";
const us = "/footer/united-states.png";

interface Country {
  name: string;
  flag: string;
}

const countries: Country[] = [
  { name: "Egypt", flag: eg },
  { name: "USA", flag: us },
];

const languages: string[] = ["English - en", "Arabic - ar"];

export default function FooterSelectors() {
  // States
  const [lang, setLang] = useState<string>("English - en");
  const [showLang, setShowLang] = useState<boolean>(false);
  const [country, setCountry] = useState<Country>({ name: "Egypt", flag: eg });
  const [showCountry, setShowCountry] = useState<boolean>(false);

  // Close dropdown after selecting an option
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLang(false);
      setShowCountry(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [lang, country]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".lang")) {
        setShowLang(false);
      }
      if (!target.closest(".country")) {
        setShowCountry(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
          {/* Language selector */}
          <div
            onClick={() => setShowLang((prev) => !prev)}
            className="lang relative flex items-center gap-2 border border-gray-600 rounded-lg px-3 py-2 hover:bg-gray-700 transition-colors"
          >
            <p className="flex items-center gap-2">
              <span className="w-5 flex justify-center items-center">
                <FaGlobe className="w-full h-full" suppressHydrationWarning />
              </span>
              {lang}
            </p>
            <button aria-label="Choose option">
              <FaChevronDown suppressHydrationWarning />
            </button>
            <div
              className={`lang-dropdown p-5 w-[150%] bg-white text-black absolute top-[150%] rounded-xl left-[-20%] flex-col before:border-transparent before:border-b-white before:border-[16px] before:top-[-22%] before:left-[50%] before:z-30 z-30 before:absolute before:size-8 ${
                showLang ? "flex" : "hidden"
              }`}
            >
              {languages.map((l) => (
                <p
                  className="hover:bg-black/5 w-full p-2 flex items-center gap-2 not-last:border-b"
                  onClick={() => setLang(l)}
                  key={l}
                >
                  {l}
                </p>
              ))}
            </div>
          </div>

          {/* Country selector */}
          <div
            onClick={() => setShowCountry((prev) => !prev)}
            className="country relative flex items-center gap-2 border border-gray-600 rounded-lg px-3 py-2 hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-center gap-2">
              <img src={country.flag} alt="country flag" className="w-6 h-4 object-cover" width={24} height={16} />
              <span>{country.name}</span>
            </div>
            <button aria-label="Choose option">
              <FaChevronDown suppressHydrationWarning />
            </button>
            <div
              className={`country-dropdown p-5 w-[150%] bg-white text-black absolute top-[150%] rounded-xl left-[-20%] flex-col before:border-transparent before:border-b-white before:border-[16px] before:top-[-22%] before:left-[50%] before:z-20 before:absolute before:size-8 ${
                showCountry ? "flex" : "hidden"
              }`}
            >
              {countries.map((c) => (
                <p
                  className="hover:bg-black/5 w-full p-2 flex items-center gap-2 not-last:border-b"
                  onClick={() => setCountry(c)}
                  key={c.name}
                >
                  <img src={c.flag} alt="country flag" className="w-6 h-4 object-cover" width={24} height={16} />
                  {c.name}
                </p>
              ))}
            </div>
          </div>
    </>
  );
}
