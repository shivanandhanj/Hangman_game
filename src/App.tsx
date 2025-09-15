import React, { useState, useCallback } from "react";
import { HangmanDraw } from "./components/HangmanDraw";
import { Word } from "./components/Word";
import { Keyboard } from "./components/keyboard";
import { words } from "./words";

function getWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function App() {
  const [wordToGuess, setWordToGuess] = useState(getWord);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const incorrectLetters = guessedLetters.filter(
    (letter) => !wordToGuess.includes(letter)
  );

  const isLoser = incorrectLetters.length >= 6;
  const isWinner = wordToGuess.split("").every((letter) =>
    guessedLetters.includes(letter)
  );

  const addGuess = useCallback(
    (letter: string) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return;
      setGuessedLetters((prev) => [...prev, letter]);
    },
    [guessedLetters, isWinner, isLoser]
  );

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-3xl font-bold">🎮 Hangman (React + TS)</h1>
      <HangmanDraw numberOfGuesses={incorrectLetters.length} />
      <Word word={wordToGuess} guessedLetters={guessedLetters} reveal={isLoser} />
      <div className="text-xl">
        {isWinner && "🎉 You Win!"}
        {isLoser && `💀 You Lose! The word was: ${wordToGuess}`}
      </div>
      <Keyboard
        activeLetters={guessedLetters.filter((l) => wordToGuess.includes(l))}
        inactiveLetters={incorrectLetters}
        addGuess={addGuess}
        disabled={isWinner || isLoser}
      />
      <button
        onClick={() => {
          setWordToGuess(getWord);
          setGuessedLetters([]);
        }}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        🔄 Restart
      </button>
    </div>
  );
}

export default App;
