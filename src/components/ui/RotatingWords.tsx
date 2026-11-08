"use client";

import { useEffect, useState } from "react";

interface RotatingWordsProps {
  words: string[];
  className?: string;
}

type Phase = "pause" | "deleting" | "typing";

/** Types a word, waits, deletes it and types the next one, forever. */
export default function RotatingWords({ words, className = "" }: RotatingWordsProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [phase, setPhase] = useState<Phase>("pause");

  useEffect(() => {
    // Visitors who prefer reduced motion simply see the first word
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const delay = phase === "pause" ? 1800 : phase === "deleting" ? 45 : 90;

    const timer = setTimeout(() => {
      if (phase === "pause") {
        setPhase("deleting");
      } else if (phase === "deleting") {
        if (text.length > 0) {
          setText(text.slice(0, -1));
        } else {
          setIndex((index + 1) % words.length);
          setPhase("typing");
        }
      } else {
        const target = words[index] ?? "";
        if (text.length < target.length) setText(target.slice(0, text.length + 1));
        else setPhase("pause");
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phase, text, index, words]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </span>
  );
}
