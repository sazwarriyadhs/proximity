"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-xl border border-transparent bg-transparent p-1">
      <button
        type="button"
        onClick={() => setLanguage("id")}
        aria-label="Bahasa Indonesia"
        aria-pressed={language === "id"}
        title="Bahasa Indonesia"
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
          language === "id"
            ? "bg-green-100 text-green-800 ring-1 ring-green-200"
            : "bg-transparent text-gray-500 hover:bg-black/5"
        }`}
      >
        <Image
          src="/branding/flags/indonesia.png"
          alt="Indonesia"
          width={24}
          height={16}
          className="h-4 w-6 rounded-sm object-cover"
        />
        <span>ID</span>
      </button>

      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="English"
        aria-pressed={language === "en"}
        title="English"
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
          language === "en"
            ? "bg-green-100 text-green-800 ring-1 ring-green-200"
            : "bg-transparent text-gray-500 hover:bg-black/5"
        }`}
      >
        <Image
          src="/branding/flags/united-kingdom.png"
          alt="United Kingdom"
          width={24}
          height={16}
          className="h-4 w-6 rounded-sm object-cover"
        />
        <span>EN</span>
      </button>
    </div>
  );
}
