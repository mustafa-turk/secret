import classNames from "classnames";
import { useReducedMotion } from "framer-motion";
import { CSSProperties, useEffect, useState } from "react";

import { codeFont } from "@/helpers/fonts";

const DURATION = 600;
const FRAME = 45;
const GLYPHS = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789#%&*+=?";

// Decorative only, the secret itself comes from crypto.getRandomValues.
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

const scramble = (value: string, settled: number) =>
  Array.from(value, (char, i) => (i < settled ? char : randomGlyph()));

function colorOf(char: string) {
  if (/[0-9]/.test(char)) return "text-[--ground]";
  if (/[a-z]/i.test(char)) return "text-white";
  return "text-zinc-400";
}

type Props = {
  value: string;
  columns: number;
  copied: boolean;
};

// Scrambles, then locks in from the first character to the last.
// Render with `key={value}` so that each new secret starts from the beginning.
export default function SecretText({ value, columns, copied }: Props) {
  const reducedMotion = useReducedMotion();
  const [settled, setSettled] = useState(0);
  const [glyphs, setGlyphs] = useState(() => scramble(value, 0));

  useEffect(() => {
    if (reducedMotion) {
      setSettled(value.length);
      return;
    }

    const start = performance.now();
    const timer = setInterval(() => {
      const progress = Math.min((performance.now() - start) / DURATION, 1);
      const count = Math.floor(progress * value.length);
      setSettled(count);
      setGlyphs(scramble(value, count));
      if (progress === 1) clearInterval(timer);
    }, FRAME);

    return () => clearInterval(timer);
  }, [value, reducedMotion]);

  return (
    <>
      <span className='sr-only select-none'>{value}</span>
      <span
        aria-hidden
        className={classNames("secret", codeFont.className, {
          "secret-copied": copied,
        })}
        style={{ "--columns": columns } as CSSProperties}
      >
        {Array.from(value, (char, i) => (
          <span
            key={i}
            className={i < settled ? colorOf(char) : "text-zinc-600"}
            style={{ "--i": i / value.length } as CSSProperties}
          >
            {i < settled ? char : glyphs[i]}
          </span>
        ))}
      </span>
    </>
  );
}
