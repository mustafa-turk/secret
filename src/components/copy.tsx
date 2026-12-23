import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";

import type { CopyStatus } from "@/hooks/use-copy";

const LABELS: Record<CopyStatus, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Try again",
};

const ANNOUNCEMENTS: Record<CopyStatus, string> = {
  idle: "",
  copied: "Password copied",
  failed: "The password could not be copied",
};

type Props = {
  status: CopyStatus;
  onClick: () => void;
};

export default function Copy({ status, onClick }: Props) {
  return (
    <>
      <motion.button
        type='button'
        whileTap={{ scale: 0.96 }}
        onClick={onClick}
        className={classNames(
          "relative h-14 flex-1 overflow-hidden rounded-[20px] font-semibold text-zinc-950 transition-colors duration-300 sm:w-36 sm:flex-none",
          status === "copied" ? "bg-white" : "bg-[--ground] hover:brightness-110"
        )}
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={status}
            className='absolute inset-0 flex items-center justify-center gap-2'
            initial={{ y: "70%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-70%", opacity: 0 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
          >
            {status === "copied" && (
              <svg width='18' height='18' viewBox='0 0 18 18' aria-hidden>
                <motion.path
                  d='M3 9.5 7.2 13.5 15 5'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
                />
              </svg>
            )}
            {LABELS[status]}
          </motion.span>
        </AnimatePresence>
      </motion.button>
      <span role='status' className='sr-only'>
        {ANNOUNCEMENTS[status]}
      </span>
    </>
  );
}
