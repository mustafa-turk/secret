import classNames from "classnames";
import { motion } from "framer-motion";

import type { Origin } from "@/components/backdrop";
import { SECRET_LENGTH, SECRET_TYPES, SecretType } from "@/constants";

type Props = {
  selected: SecretType;
  onSelect: (type: SecretType, origin: Origin) => void;
};

export default function LengthPicker({ selected, onSelect }: Props) {
  return (
    <div
      role='group'
      aria-label='Password length'
      className='flex h-14 shrink-0 rounded-[20px] bg-white/10 p-1 sm:flex-1'
    >
      {(Object.keys(SECRET_TYPES) as SecretType[]).map((type) => {
        const isSelected = type === selected;
        return (
          <button
            key={type}
            type='button'
            aria-pressed={isSelected}
            onClick={(event) => {
              if (isSelected) return;
              const box = event.currentTarget.getBoundingClientRect();
              onSelect(type, {
                x: box.left + box.width / 2,
                y: box.top + box.height / 2,
              });
            }}
            className={classNames(
              "relative flex-1 whitespace-nowrap rounded-2xl text-[15px] font-medium transition-colors duration-200",
              isSelected ? "text-zinc-950" : "text-zinc-300 hover:text-white"
            )}
          >
            {isSelected && (
              <motion.span
                layoutId='selected-length'
                className='absolute inset-0 bg-white'
                style={{ borderRadius: 16 }}
                transition={{ type: "spring", duration: 0.45, bounce: 0.2 }}
              />
            )}
            <span className='relative'>
              {SECRET_TYPES[type]}{" "}
              <span className='tabular-nums opacity-70'>
                {SECRET_LENGTH[type]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
