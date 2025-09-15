import React from "react";

type WordProps = {
  word: string;
  guessedLetters: string[];
  reveal?: boolean;
};

export function Word({ word, guessedLetters, reveal = false }: WordProps) {
  return (
    <div className="flex gap-2 text-2xl font-mono uppercase">
      {word.split("").map((letter, index) => (
        <span key={index} className="border-b-2 border-black w-6 text-center">
          {guessedLetters.includes(letter) || reveal ? letter : ""}
        </span>
      ))}
    </div>
  );
}
