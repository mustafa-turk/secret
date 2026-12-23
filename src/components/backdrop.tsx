import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export type Origin = { x: number; y: number };

type Props = {
  color: string;
  origin: Origin;
};

type Layer = Props & { id: number };

// Fills the page with a colour. A new colour spreads out from the control that
// caused it, and the layers below are dropped once it covers the page.
export default function Backdrop({ color, origin }: Props) {
  const reducedMotion = useReducedMotion();
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, color, origin }]);

  useEffect(() => {
    setLayers((current) => {
      const top = current[current.length - 1];
      if (top.color === color) return current;
      return [...current, { id: top.id + 1, color, origin }];
    });
  }, [color, origin]);

  return (
    <div aria-hidden className='fixed inset-0 -z-10'>
      {layers.map(({ id, color, origin }) => {
        const at = `${origin.x}px ${origin.y}px`;
        return (
          <motion.div
            key={id}
            className='absolute inset-0'
            style={{ backgroundColor: color }}
            initial={
              id === 0
                ? false
                : reducedMotion
                ? { opacity: 0 }
                : { clipPath: `circle(0vmax at ${at})` }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: `circle(150vmax at ${at})` }
            }
            transition={{
              duration: reducedMotion ? 0.3 : 0.9,
              ease: [0.3, 0, 0.2, 1],
            }}
            onAnimationComplete={() =>
              setLayers((current) => current.filter((layer) => layer.id >= id))
            }
          />
        );
      })}
    </div>
  );
}
