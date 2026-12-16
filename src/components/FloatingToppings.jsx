import { AnimatePresence, motion } from 'framer-motion';

function ToppingShape({ type, index }) {
  if (type === 'chocolate') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-md">
        {index % 2 === 0 ? (
          <path
            d="M24 6 C29 14 40 24 38 34 C36 42 12 42 10 34 C8 24 19 14 24 6 Z"
            fill="#3B1B0A"
          />
        ) : (
          <path
            d="M12 16 L32 10 L38 30 L18 38 Z"
            fill="#4A2410"
            stroke="#2D1407"
            strokeWidth="2"
          />
        )}
        <path
          d="M21 15 C23 19 26 23 26 28"
          stroke="#7A4426"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'oreo') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-md">
        <path
          d="M10 18 L28 8 L40 22 L30 38 L12 34 Z"
          fill="#1F1D1B"
        />
        <path
          d="M14 20 L27 12 L34 22 L26 32 L15 29 Z"
          fill="#2F2B28"
        />
        <circle cx="24" cy="22" r="3" fill="#F4EFE6" />
      </svg>
    );
  }

  if (type === 'strawberry') {
    return (
      <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-md">
        <path
          d="M14 14 C18 8 32 10 36 20 C39 29 29 40 20 39 C12 38 9 23 14 14 Z"
          fill="#D62C4A"
        />
        <path d="M18 12 L24 6 L30 12 L25 16 Z" fill="#2D7A31" />
        <circle cx="22" cy="22" r="1.4" fill="#FFE082" />
        <circle cx="28" cy="26" r="1.4" fill="#FFE082" />
        <circle cx="21" cy="31" r="1.4" fill="#FFE082" />
      </svg>
    );
  }

  // Mix toppings for Trio Gabinest
  const cycle = ['chocolate', 'oreo', 'strawberry'];
  return <ToppingShape type={cycle[index % cycle.length]} index={index} />;
}

const toppingSlots = [
  {
    className: 'top-[22%] left-[8%] sm:left-[18%] h-11 w-11 sm:h-14 sm:w-14 blur-[0.5px]',
    rotate: -24,
    delay: 0,
  },
  {
    className: 'top-[38%] left-[4%] sm:left-[12%] h-8 w-8 sm:h-10 sm:w-10 blur-[2px] opacity-80',
    rotate: 35,
    delay: 0.05,
  },
  {
    className: 'top-[54%] left-[12%] sm:left-[23%] h-12 w-12 sm:h-16 sm:w-16',
    rotate: 18,
    delay: 0.08,
  },
  {
    className: 'top-[24%] right-[9%] sm:right-[19%] h-10 w-10 sm:h-14 sm:w-14 blur-[1px]',
    rotate: 28,
    delay: 0.04,
  },
  {
    className: 'top-[46%] right-[6%] sm:right-[14%] h-12 w-12 sm:h-16 sm:w-16',
    rotate: -32,
    delay: 0.09,
  },
  {
    className: 'top-[62%] right-[14%] sm:right-[24%] h-8 w-8 sm:h-10 sm:w-10 blur-[2.5px] opacity-75',
    rotate: 12,
    delay: 0.12,
  },
];

export default function FloatingToppings({ toppingType, slideKey }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slideKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="relative h-full w-full"
        >
          {toppingSlots.map((slot, idx) => (
            <motion.div
              key={`${slideKey}-${idx}`}
              initial={{
                opacity: 0,
                y: idx % 2 === 0 ? 22 : -22,
                scale: 0.65,
                rotate: slot.rotate - 25,
              }}
              animate={{
                opacity: 1,
                y: [0, idx % 2 === 0 ? -7 : 7, 0],
                scale: 1,
                rotate: slot.rotate,
              }}
              transition={{
                opacity: { duration: 0.3, delay: slot.delay },
                scale: { type: 'spring', stiffness: 220, damping: 18, delay: slot.delay },
                rotate: { type: 'spring', stiffness: 200, damping: 20, delay: slot.delay },
                y: {
                  duration: 3.8 + idx * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: slot.delay,
                },
              }}
              className={`absolute ${slot.className}`}
            >
              <ToppingShape type={toppingType} index={idx} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
