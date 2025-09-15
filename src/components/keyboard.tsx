import React from "react";

const KEYS = "abcdefghijklmnopqrstuvwxyz".split("");

type KeyboardProps = {
  activeLetters: string[];
  inactiveLetters: string[];
  addGuess: (letter: string) => void;
  disabled?: boolean;
};

export function Keyboard({
  activeLetters,
  inactiveLetters,
  addGuess,
  disabled = false,
}: KeyboardProps) {
  return (
    <div className="grid grid-cols-9 gap-2 max-w-lg">
      {KEYS.map((key) => {
        const isActive = activeLetters.includes(key);
        const isInactive = inactiveLetters.includes(key);
        return (
          <button
            key={key}
            onClick={() => addGuess(key)}
            disabled={isActive || isInactive || disabled}
            className={`p-2 border rounded uppercase font-bold
              ${isActive ? "bg-green-400" : ""}
              ${isInactive ? "bg-red-400" : ""}
              ${disabled ? "opacity-50" : "hover:bg-gray-200"}`}
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}
