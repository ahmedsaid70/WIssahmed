"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const flowers = [
  { emoji: "🌸", left: "8%", top: "16%", delay: 0, duration: 4.2, size: "text-3xl" },
  { emoji: "🌷", left: "82%", top: "13%", delay: 0.6, duration: 4.8, size: "text-4xl" },
  { emoji: "🌼", left: "13%", top: "72%", delay: 0.9, duration: 5.1, size: "text-3xl" },
  { emoji: "🌺", left: "84%", top: "73%", delay: 0.3, duration: 4.5, size: "text-4xl" },
  { emoji: "🌻", left: "50%", top: "8%", delay: 1.1, duration: 5.3, size: "text-2xl" },
  { emoji: "💐", left: "50%", top: "87%", delay: 0.8, duration: 4.7, size: "text-3xl" },
  { emoji: "🌷", left: "4%", top: "43%", delay: 1.4, duration: 5.4, size: "text-2xl" },
  { emoji: "🌸", left: "91%", top: "45%", delay: 0.2, duration: 4.9, size: "text-3xl" },
];

const petals = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 47 + 13) % 100}%`,
  delay: (index % 8) * 0.4,
  duration: 5 + (index % 5) * 0.7,
  rotate: index % 2 === 0 ? 360 : -360,
}));

const DISPLAY_DURATION_MS = 10_000;

export function BirthdayGreeting() {
  const [isBirthday, setIsBirthday] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const today = new Date();
    if (today.getMonth() !== 11 || today.getDate() !== 8) return;

    setIsBirthday(true);
    const timeout = window.setTimeout(() => setIsBirthday(false), DISPLAY_DURATION_MS);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {isBirthday && !dismissed && (
        <motion.section
          aria-label="Wissami's birthday celebration"
          aria-modal="true"
          role="dialog"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-b from-rose-50 to-white px-5 text-center text-neutral-900 dark:from-neutral-950 dark:to-neutral-950 dark:text-neutral-100"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {flowers.map((flower, index) => (
              <motion.span
                key={`flower-${index}`}
                className={`absolute ${flower.size} select-none drop-shadow-sm`}
                style={{ left: flower.left, top: flower.top }}
                animate={prefersReducedMotion ? undefined : { y: [0, -13, 0], rotate: [-8, 8, -8] }}
                transition={{ duration: flower.duration, delay: flower.delay, repeat: Infinity, ease: "easeInOut" }}
              >
                {flower.emoji}
              </motion.span>
            ))}
            {!prefersReducedMotion && petals.map((petal, index) => (
              <motion.span
                key={`petal-${index}`}
                className="absolute top-[-5%] h-2.5 w-2 rounded-full bg-rose-300/70"
                style={{ left: petal.left }}
                animate={{ y: [0, "110vh"], x: [0, index % 2 === 0 ? 25 : -25], rotate: [0, petal.rotate], opacity: [0, 0.8, 0.7] }}
                transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg rounded-3xl border border-rose-200 bg-white/90 p-7 shadow-xl shadow-rose-200/40 backdrop-blur-sm sm:p-10 dark:border-rose-500/20 dark:bg-neutral-900/90 dark:shadow-black/20"
          >
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="mb-4 text-5xl sm:text-6xl"
            >
              💐
            </motion.div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-500 dark:text-rose-400">
              Today is all about you
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-rose-600 sm:text-5xl dark:text-rose-400">
              Happy Birthday,
              <span className="mt-1 block">Wissami!</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              Wishing you a day as lovely and bright as you are. You deserve all the love, laughter,
              and happiness in the world! 💖
            </p>
            <div className="mt-5 flex justify-center gap-3 text-2xl" aria-hidden="true">
              <span>🌷</span><span>🌸</span><span>🌼</span><span>🌺</span><span>🌷</span>
            </div>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="mt-7 rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
            >
              Continue to our little world
            </button>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
