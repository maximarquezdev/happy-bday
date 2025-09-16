import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { steps } from "../utils/steps";

const Home = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showButtons, setShowButtons] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleOptionClick = (value) => {
    if (value === "finish") {
      console.log("Flujo terminado ✅");
      return;
    }
    const targetIndex = steps.findIndex((step) => step.id === value);
    if (targetIndex !== -1) {
      setCurrentStep(targetIndex);
      setShowButtons(false);
      setImageLoaded(false);
    }
  };

  const step = steps[currentStep];

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        when: "beforeChildren",
        delay: 1,
      },
    },
  };

  const word = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex items-center justify-center flex-col h-screen text-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={imageLoaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ opacity: { delay: 0.3 } }}
      >
        <motion.div
          key={`text-${step.id}`}
          className="flex flex-col items-center w-64 top-[20%] p-2 rounded shadow-2xl"
          variants={container}
          initial="hidden"
          animate="visible"
          onAnimationComplete={() => setShowButtons(true)}
        >
          <div className="flex flex-wrap justify-center gap-1">
            {step.text.split(" ").map((wordText, index) => (
              <motion.span key={index} variants={word}>
                {wordText}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={showButtons ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex gap-1"
          >
            {step.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionClick(option.value)}
                className="px-2 py-2 mt-4 min-w-12 rounded text-neutral-700 hover:bg-blue-600 transition"
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center mt-10"
        >
          <img
            src={step.image}
            alt={`Step ${step.id}`}
            className="w-64 h-64 object-contain"
            onLoad={() => setImageLoaded(true)}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Home;
