import React from "react";  


const HEAD = <div className="w-12 h-12 rounded-full border-4 border-black absolute top-10 right-[-20px]" />;
const BODY = <div className="w-1 h-24 bg-black absolute top-22 right-0" />;
const RIGHT_ARM = <div className="w-20 h-1 bg-black absolute top-28 right-[-80px] rotate-[-30deg]" />;
const LEFT_ARM = <div className="w-20 h-1 bg-black absolute top-28 right-0 rotate-[30deg]" />;
const RIGHT_LEG = <div className="w-20 h-1 bg-black absolute top-48 right-[-70px] rotate-[60deg]" />;
const LEFT_LEG = <div className="w-20 h-1 bg-black absolute top-48 right-[-10px] rotate-[-60deg]" />;


const BODY_PARTS=[HEAD, BODY, RIGHT_ARM, LEFT_ARM, RIGHT_LEG, LEFT_LEG];

type HangmanDrawProps={
    numberOfGuesses:number;
};

export function HangmanDraw({numberOfGuesses}:HangmanDrawProps){
    return (
        <div className="relative">
            {BODY_PARTS.slice(0,numberOfGuesses)}

             <div className="h-10 w-1 bg-black ml-[140px]" />
      <div className="w-32 h-1 bg-black ml-[10px]" />
      <div className="h-[250px] w-1 bg-black ml-[10px]" />
      <div className="w-40 h-1 bg-black" />
        </div>
    );
}