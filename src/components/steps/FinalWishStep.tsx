import { motion } from 'motion/react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { birthdayConfig } from '../../config/birthdayConfig';
import {
  BloomingFlowerSvg,
  ButterflySvg,
  CuteTeddyBadge,
} from '../RomanticIllustrations';

interface FinalWishStepProps {
  onReplay: () => void;
  onFinalBurst: () => void;
}

export function FinalWishStep({
  onReplay,
  onFinalBurst,
}: FinalWishStepProps) {
  useEffect(() => {
    onFinalBurst();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-4 pb-16 sm:py-8">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#F9A8D4] bg-gradient-to-b from-[#FFF0F5] via-[#FFE4EE] to-[#F3E8FF] px-5 py-6 text-center shadow-[0_24px_60px_-15px_rgba(236,72,153,0.35)] sm:max-w-xl sm:px-10 sm:py-10">
        {/* Sunset pink glow behind flowers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#FDE68A]/45 blur-3xl"
        />

        {/* Blooming flowers bouquet */}
        <div className="relative mx-auto mb-2 flex items-end justify-center gap-1 sm:mb-4">
          <div className="animate-float-bob" style={{ animationDelay: '0.4s' }}>
            <BloomingFlowerSvg
              petalColor="#DDD6FE"
              centerColor="#FDE68A"
              className="h-10 w-10 sm:h-14 sm:w-14"
              delay={0.15}
            />
          </div>
          <div className="animate-float-bob">
            <BloomingFlowerSvg
              petalColor="#F472B6"
              centerColor="#FEF08A"
              className="h-14 w-14 sm:h-20 sm:w-20"
              delay={0}
            />
          </div>
          <div className="animate-float-bob" style={{ animationDelay: '0.8s' }}>
            <BloomingFlowerSvg
              petalColor="#FBCFE8"
              centerColor="#FDE047"
              className="h-10 w-10 sm:h-14 sm:w-14"
              delay={0.3}
            />
          </div>
        </div>

        {/* Floating butterflies & teddy */}
        <div className="mb-2 flex items-center justify-center gap-3">
          <ButterflySvg className="h-7 w-7 animate-float-bob sm:h-9 sm:w-9" />
          <CuteTeddyBadge className="h-10 w-10 sm:h-14 sm:w-14" />
          <Sparkles className="h-5 w-5 text-[#EC4899] animate-twinkle sm:h-6 sm:w-6" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-handwritten text-3xl leading-tight font-bold text-[#831843] sm:text-5xl"
        >
          {birthdayConfig.finalWish.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#5C3144] sm:mt-4 sm:text-base"
        >
          {birthdayConfig.finalWish.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.42 }}
          className="mx-auto mt-3.5 max-w-sm rounded-2xl border border-white/80 bg-white/75 px-4 py-2.5 backdrop-blur-xs sm:mt-5 sm:px-5 sm:py-4"
        >
          <Heart className="mx-auto mb-1 h-4 w-4 fill-[#EC4899] text-[#EC4899] sm:h-5 sm:w-5" />
          <p className="font-handwritten text-lg font-semibold text-[#9D174D] sm:text-2xl">
            “{birthdayConfig.finalWish.closingQuote}”
          </p>
        </motion.div>

        <div className="mt-4 flex flex-col gap-2.5 sm:mt-7 sm:gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onFinalBurst}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-[#F472B6] bg-white/90 px-5 py-2.5 text-xs font-semibold text-[#9D174D] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] sm:min-h-[48px] sm:text-sm"
          >
            <Sparkles className="h-4 w-4 text-[#EC4899]" />
            <span>Taburkan Bunga &amp; Confetti Lagi ✨</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onReplay}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] via-[#F472B6] to-[#C084FC] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-300/45 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] sm:min-h-[52px] sm:text-base"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{birthdayConfig.finalWish.replayText}</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
