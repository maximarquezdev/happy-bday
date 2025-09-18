import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Card from "./Card/Card";
import { initialStepId, steps } from "../utils/steps";

const rotationKeys = ["rotate", "rotateX", "rotateY"];
const confettiColors = ["#F973A1", "#FACC15", "#34D399", "#60A5FA", "#F87171"];
const FALL_DISTANCE = 900;
const HAPPY_BIRTHDAY_AUDIO = "/assets/sounds/happy-birthday.mp3";
const FINALE_AUDIO = "/assets/sounds/no-puede-hacer-tanto-calor-grantono.mp3";

const createConfettiPieces = () =>
  Array.from({ length: 80 }, () => ({
    left: Math.random(),
    delay: Math.random() * 1.5,
    duration: 2.4 + Math.random() * 1.6,
    rotate: 90 + Math.random() * 220,
    width: 6 + Math.random() * 8,
    height: 12 + Math.random() * 16,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));

const ConfettiLayer = () => {
  const pieces = useMemo(createConfettiPieces, []);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      aria-hidden="true"
    >
      {pieces.map((piece, index) => (
        <motion.span
          key={`confetti-${index}`}
          className="absolute block rounded-sm shadow-[0_0_8px_rgba(255,255,255,0.35)]"
          style={{
            left: `${piece.left * 100}%`,
            top: -120,
            width: `${piece.width}px`,
            height: `${piece.height}px`,
            backgroundColor: piece.color,
          }}
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: [0, FALL_DISTANCE],
            opacity: [0, 1, 1, 0],
            rotate: [0, piece.rotate, piece.rotate * 1.3],
          }}
          transition={{
            duration: piece.duration,
            repeat: Infinity,
            delay: piece.delay,
            ease: "linear",
          }}
        />
      ))}
    </motion.div>
  );
};

const Home = () => {
  const [currentStepId, setCurrentStepId] = useState(initialStepId);
  const [showOptions, setShowOptions] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasStartedSong, setHasStartedSong] = useState(false);
  const [isFinaleAudioPlaying, setIsFinaleAudioPlaying] = useState(false);

  const happySongRef = useRef(null);
  const finaleAudioRef = useRef(null);
  const finaleEndedHandlerRef = useRef(null);

  const step = steps[currentStepId];

  const stopHappySong = () => {
    if (happySongRef.current) {
      happySongRef.current.pause();
      happySongRef.current.currentTime = 0;
      happySongRef.current = null;
    }
  };

  const stopFinaleAudio = () => {
    if (finaleAudioRef.current) {
      if (finaleEndedHandlerRef.current) {
        finaleAudioRef.current.removeEventListener(
          "ended",
          finaleEndedHandlerRef.current
        );
      }
      finaleAudioRef.current.pause();
      finaleAudioRef.current.currentTime = 0;
      finaleAudioRef.current = null;
    }
    finaleEndedHandlerRef.current = null;
    setIsFinaleAudioPlaying(false);
  };

  const handleOptionClick = (value) => {
    if (value === "finish") {
      return;
    }

    if (value === "restart") {
      stopHappySong();
      stopFinaleAudio();
      setHasStartedSong(false);
      setCurrentStepId(initialStepId);
    } else if (typeof value === "string" && steps[value]) {
      setCurrentStepId(value);
    } else {
      return;
    }

    setShowOptions(false);
    setImageLoaded(false);
  };

  useEffect(() => {
    if (step?.id === "finale") {
      stopHappySong();
      return;
    }

    if (step?.id === "happyBDay" && !hasStartedSong) {
      const audio = new Audio(HAPPY_BIRTHDAY_AUDIO);
      audio.loop = false;
      happySongRef.current = audio;

      const handleEnded = () => {
        happySongRef.current = null;
      };

      audio.addEventListener("ended", handleEnded, { once: true });

      void audio.play().catch(() => {
        happySongRef.current = null;
      });

      setHasStartedSong(true);

      return () => {
        audio.removeEventListener("ended", handleEnded);
      };
    }

    return undefined;
  }, [step?.id, hasStartedSong]);

  useEffect(
    () => () => {
      stopHappySong();
      stopFinaleAudio();
    },
    []
  );

  useEffect(() => {
    if (step?.id !== "finale") {
      stopFinaleAudio();
    }
  }, [step?.id]);

  if (!step) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p>No se encontro el paso solicitado.</p>
      </div>
    );
  }

  const floatDuration = step.imageAnimation?.duration ?? 2.2;
  const showConfetti = step.backgroundEffect === "confetti";

  const imageAnimate = imageLoaded
    ? { opacity: 1, scale: 1, y: 0 }
    : { opacity: 0, scale: 0.92, y: 0 };

  const imageTransition = {
    opacity: { duration: 0.45, ease: "easeOut" },
    scale: { duration: 0.45, ease: "easeOut" },
    y: { duration: 0.45, ease: "easeOut" },
  };

  rotationKeys.forEach((key) => {
    const rotationValue = step.imageAnimation?.[key];
    if (typeof rotationValue !== "number" || rotationValue === 0) {
      return;
    }

    imageAnimate[key] = imageLoaded ? [0, rotationValue, 0] : 0;

    imageTransition[key] = {
      duration: floatDuration * 2,
      repeat: imageLoaded ? Infinity : 0,
      repeatType: "mirror",
      ease: "easeInOut",
    };
  });

  const handleFinaleAudioToggle = () => {
    if (isFinaleAudioPlaying) {
      stopFinaleAudio();
      return;
    }

    const audio = new Audio(FINALE_AUDIO);
    finaleAudioRef.current = audio;

    const handleEnded = () => {
      finaleAudioRef.current = null;
      finaleEndedHandlerRef.current = null;
      setIsFinaleAudioPlaying(false);
    };

    finaleEndedHandlerRef.current = handleEnded;
    audio.addEventListener("ended", handleEnded, { once: true });

    audio
      .play()
      .then(() => {
        setIsFinaleAudioPlaying(true);
      })
      .catch(() => {
        stopFinaleAudio();
      });
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center text-white">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.25),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,_rgba(129,140,248,0.18),_transparent_60%)]" />

      <AnimatePresence>
        {showConfetti && <ConfettiLayer key={`confetti-${currentStepId}`} />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Card
          key={step.id}
          step={step}
          showOptions={showOptions}
          onOptionClick={handleOptionClick}
          onTextAnimationComplete={() => setShowOptions(true)}
        />
      </AnimatePresence>

      {step.id === "finale" && (
        <div className="z-30 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleFinaleAudioToggle}
            className="rounded-full bg-white/90 px-6 py-2 text-sm font-semibold text-neutral-800 shadow-lg transition hover:bg-white"
          >
            {isFinaleAudioPlaying ? "Detener audio " : " Reproducir audio"}
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={`image-wrapper-${step.id}`}
          className="relative flex h-72 w-72 items-center justify-center rounded-full p-8"
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -24 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ perspective: 1200 }}
        >
          <motion.img
            key={`image-${step.id}`}
            src={step?.image?.src}
            alt={step?.image?.alt}
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={imageAnimate}
            transition={imageTransition}
            onLoad={() => setImageLoaded(true)}
            className="h-56 w-56 object-contain drop-shadow-[0_22px_40px_rgba(244,114,182,0.45)]"
            draggable={false}
            style={{ transformStyle: "preserve-3d" }}
          />
          <div
            className="pointer-events-none absolute inset-0 -z-10 blur-3xl"
            aria-hidden
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Home;
