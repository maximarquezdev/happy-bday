import React from "react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.04,
    },
  },
  exit: { opacity: 0, y: -16, scale: 0.98, transition: { duration: 0.22 } },
};

const paragraphVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.015 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const Card = ({
  step,
  showOptions,
  onOptionClick,
  onTextAnimationComplete,
}) => {
  const paragraphs = Array.isArray(step.text) ? step.text : [step.text];

  return (
    <motion.div
      className="relative flex w-full max-w-lg flex-col items-center gap-2 rounded-[2.5rem] border border-fuchsia-200/20 bg-white p-7 text-neutral-800 shadow-[0_30px_90px_rgba(76,29,149,0.35)] backdrop-blur z-20"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onAnimationComplete={(definition) => {
        if (
          definition === "visible" &&
          typeof onTextAnimationComplete === "function"
        ) {
          onTextAnimationComplete();
        }
      }}
    >
      <span
        className="pointer-events-none absolute -bottom-10 left-1/2 h-10 w-24 -translate-x-1/2 rounded-full  blur-xl z-10"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -bottom-2 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 rounded-lg bg-white shadow-lg z-10"
        aria-hidden
      />

      {step.title && (
        <motion.h2
          className="text-xl font-semibold text-neutral-900"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {step.title}
        </motion.h2>
      )}

      <div className="flex flex-col flex-wrap  overflow-y-scroll gap-1 justify-center leading-relaxed">
        {paragraphs.map((paragraph, index) => (
          <motion.p
            key={`${step.id}-paragraph-${index}`}
            variants={paragraphVariants}
            className="flex gap-1 p-1 flex-wrap items-center max-h-40 justify-center overflow-y-scroll"
          >
            {paragraph.split(" ").map((word, wordIndex) => (
              <motion.span
                key={`${step.id}-word-${index}-${wordIndex}`}
                variants={wordVariants}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>
        ))}
      </div>

      {Array.isArray(step.options) && step.options.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={showOptions ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="mt-1 flex flex-wrap justify-center gap-3"
        >
          {step?.options.map((option) => (
            <button
              key={`${step.id}-option-${option.value}`}
              type="button"
              onClick={() => onOptionClick(option.value)}
              className="rounded-3xl bg-gradient-to-r from-fuchsia-300 via-rose-200 to-amber-200 px-5 py-2 text-sm font-semibold text-neutral-800 shadow-lg shadow-fuchsia-200/50 transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300"
            >
              {option.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Card;
