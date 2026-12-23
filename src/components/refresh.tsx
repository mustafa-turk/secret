import { motion } from "framer-motion";
import { useState } from "react";
import { GrRefresh } from "react-icons/gr";

type Props = {
  onClick: () => void;
};

export default function Refresh({ onClick }: Props) {
  const [turns, setTurns] = useState(0);

  return (
    <motion.button
      type='button'
      aria-label='Generate a new password'
      title='Generate a new password'
      whileTap={{ scale: 0.94 }}
      className='grid h-14 w-14 shrink-0 place-items-center rounded-[20px] bg-white/10 text-white transition-colors hover:bg-white/20'
      onClick={() => {
        setTurns(turns + 1);
        onClick();
      }}
    >
      <motion.span
        animate={{ rotate: turns * 360 }}
        transition={{ type: "spring", duration: 0.8, bounce: 0.25 }}
      >
        <GrRefresh size={20} aria-hidden />
      </motion.span>
    </motion.button>
  );
}
