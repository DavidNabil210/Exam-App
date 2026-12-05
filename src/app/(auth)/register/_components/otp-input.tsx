"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

type OtpInputProps = {
  value: string; // e.g. "123" while typing, "123456" when complete
  onChange: (value: string) => void;
  length?: number;
  invalid?: boolean;
  disabled?: boolean;
};

// 6 small boxes, one digit each.
// The real value is ONE string; each box just shows one character of it.
export function OtpInput({ value, onChange, length = 6, invalid, disabled }: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const focusBox = (index: number) => {
    const box = inputsRef.current[Math.max(0, Math.min(index, length - 1))];
    box?.focus();
    box?.select();
  };

  // Put a digit at position "index"
  const setDigitAt = (index: number, digit: string) => {
    const chars = value.padEnd(length, " ").split("");
    chars[index] = digit || " ";
    onChange(chars.join("").trimEnd().replace(/ /g, ""));
  };

  function handleChange(index: number, e: React.ChangeEvent<HTMLInputElement>) {
    const digit = e.target.value.replace(/\D/g, "").slice(-1); // keep the last digit typed
    if (!digit) return;
    setDigitAt(index, digit);
    focusBox(index + 1); // jump to the next box
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[index]) {
        setDigitAt(index, ""); // delete this box
      } else {
        setDigitAt(index - 1, ""); // box already empty → delete the previous one
        focusBox(index - 1);
      }
    }
    if (e.key === "ArrowLeft") focusBox(index - 1);
    if (e.key === "ArrowRight") focusBox(index + 1);
  }

  // Pasting "123456" fills all the boxes at once
  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!digits) return;
    onChange(digits);
    focusBox(digits.length);
  }

  return (
    <div className="flex justify-center gap-3">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el;
          }}
          value={value[index] ?? ""}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          disabled={disabled}
          aria-label={`Digit ${index + 1}`}
          className={cn(
            "size-10 border border-gray-200 text-center text-sm text-gray-800 outline-none transition-colors focus:border-blue-600 focus:text-blue-600",
            invalid && "border-red-600"
          )}
        />
      ))}
    </div>
  );
}