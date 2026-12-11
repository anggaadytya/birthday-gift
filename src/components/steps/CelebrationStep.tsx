import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { birthdayConfig } from '../../config/birthdayConfig';
import {
  BloomingFlowerSvg,
  ButterflySvg,
  CuteBirthdayCake,
  CuteTeddyBadge,
} from '../RomanticIllustrations';

interface CelebrationStepProps {
  onNext: () => void;
  onCelebrationBurst: () => void;
}

export function CelebrationStep({
  onNext,
  onCelebrationBurst,
}: CelebrationStepProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  useEffect(() => {
    onCelebrationBurst();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleCandles = () => {
    const nextLit = !candlesLit;
    setCandlesLit(nextLit);
    if (!nextLit) {
      setWishMade(true);
      onCelebrationBurst();
    }
  };

  return (
    <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-10 pb-16 sm:py-8">
      <div className="relative w-full max-w-lg rounded-3xl border border-[#FBCFE8] bg-gradient-to-b from-white/95 to-[#FFF0F5]/95 px-5 py-5 text-center shadow-[0_24px_60px_-15px_rgba(236,72,153,0.3)] backdrop-blur-md sm:max-w-xl sm:px-10 sm:py-10">
        {/* Corner floral & cute decorations */}
        <div className="pointer-events-none absolute -top-5 -left-3 animate-float-bob">
          <BloomingFlowerSvg petalColor="#F472B6" className="h-11 w-11 sm:h-14 sm:w-14" />
        </div>
        <div
          className="pointer-events-none absolute -top-5 -right-3 animate-float-bob"
          style={{ animationDelay: '0.8s' }}
        >
          <CuteTeddyBadge className="h-11 w-11 sm:h-14 sm:w-14" />
        </div>
        <div
          className="pointer-events-none absolute -bottom-4 left-4 animate-float-bob"
          style={{ animationDelay: '1.2s' }}
        >
          <ButterflySvg className="h-9 w-9 sm:h-11 sm:w-11" />
        </div>

        {/* Sparkle + Hearts row */}
        <div className="mb-1 flex items-center justify-center gap-2 text-[#EC4899]">
          <Sparkles className="h-4 w-4 text-[#A855F7] animate-twinkle" />
          <Heart className="h-4 w-4 fill-[#F472B6]" />
          <Sparkles className="h-4 w-4 text-[#F59E0B] animate-twinkle" />
        </div>

        {/* Interactive Cake */}
        <div className="flex flex-col items-center">
          <CuteBirthdayCake
            candlesLit={candlesLit}
            onToggleCandles={handleToggleCandles}
            size="sm"
          />
          <button
            type="button"
            onClick={handleToggleCandles}
            className="mt-1 rounded-full bg-[#FCE7F3] px-3 py-1 text-[11px] font-medium text-[#9D174D] transition-colors hover:bg-[#FBCFE8] sm:text-xs"
          >
            {candlesLit
              ? '✨ Tap kue untuk tiup lilin & make a wish'
              : '🕯️ Lilin ditiup! Tap lagi untuk nyalakan'}
          </button>
          {wishMade && !candlesLit && (
            <motion.p
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 font-handwritten text-base font-semibold text-[#BE185D] sm:text-lg"
            >
              Semoga semua harapanmu terkabul yaa sayanggg ♡
            </motion.p>
          )}
        </div>

        {/* Main Celebration Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-3 text-base leading-snug font-bold tracking-tight text-[#9D174D] sm:mt-4 sm:text-2xl"
        >
          {birthdayConfig.celebration.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mt-1 font-handwritten text-2xl font-bold text-[#DB2777] sm:mt-2 sm:text-4xl"
        >
          {birthdayConfig.celebration.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#5C3144] sm:mt-4 sm:text-base"
        >
          {birthdayConfig.celebration.message}
        </motion.p>

        {/* Next CTA */}
        <div className="mt-5 sm:mt-7">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#EC4899] via-[#F472B6] to-[#C084FC] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-300/45 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] sm:min-h-[52px] sm:text-base"
          >
            {birthdayConfig.celebration.ctaText}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
