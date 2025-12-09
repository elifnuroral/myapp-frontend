"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface DropdownProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export default function Dropdown({
  label,
  value,
  options,
  onChange,
}: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-48 select-none">
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="
          flex items-center justify-between
          w-full px-4 py-2 
          bg-white border border-gray-300 
          rounded-xl shadow-sm
          hover:border-purple-400 
          transition
        "
      >
        <span className="text-gray-700 text-center w-full">
          {value || label}
        </span>

        <ChevronDown
          size={18}
          className={`text-gray-500 transition-transform absolute right-3 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN MENU */}
      {open && (
        <div
          className="
            absolute mt-2 w-full 
            bg-white shadow-lg border border-gray-200 
            rounded-xl p-2 z-50
            animate-[fadeIn_0.15s_ease-out]
          "
        >
          {/* 🔹 HEPSİ */}
          <button
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
            className="
              block w-full text-center px-3 py-2 
              rounded-lg text-gray-700 
              hover:bg-purple-50 hover:text-purple-600
            "
          >
            Hepsi
          </button>

          {/* Divider */}
          <div className="w-full h-px bg-gray-200 my-1" />

          {/* OTHER OPTIONS */}
          {options.map((item, index) => (
            <div key={item}>
              <button
                onClick={() => {
                  onChange(item);
                  setOpen(false);
                }}
                className="
                  block w-full text-center px-3 py-2 
                  rounded-lg text-gray-700 
                  hover:bg-purple-50 hover:text-purple-600
                "
              >
                {item}
              </button>

              {/* Divider (son elemandan sonra yok) */}
              {index !== options.length - 1 && (
                <div className="w-full h-px bg-gray-200 my-1" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
