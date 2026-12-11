import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig';
import {
  BloomingFlowerSvg,
  ButterflySvg,
  CuteBirthdayCake,
} from '../RomanticIllustrations';

interface WelcomeStepProps {
  onStart: () => void;
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-4 pb-16 sm:pb-8">
      <div className="relative w-full max-w-md rounded-3xl border border-[#FBCFE8] bg-white/88 px-5 py-6 text-center shadow-[0_20px_50px_-15px_rgba(244,114,182,0.28)] backdrop-blur-md sm:max-w-lg sm:px-10 sm:py-10">
        {/* Decorative floating flowers & butterfly */}
        <div className="pointer-events-none absolute -top-5 -left-3 animate-float-bob">
          <BloomingFlowerSvg petalColor="#F9A8D4" className="h-12 w-12 sm:h-14 sm:w-14" />
        </div>
        <div
          className="pointer-events-none absolute -top-4 -right-2 animate-float-bob"
          style={{ animationDelay: '1.1s' }}
        >
          <ButterflySvg className="h-10 w-10 sm:h-12 sm:w-12" />
        </div>
        <div
          className="pointer-events-none absolute -bottom-4 right-5 animate-float-bob"
          style={{ animationDelay: '0.6s' }}
        >
          <BloomingFlowerSvg
            petalColor="#DDD6FE"
            centerColor="#FBCFE8"
            className="h-10 w-10 sm:h-12 sm:w-12"
            delay={0.2}
          />
        </div>

        {/* Cute floating hearts */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center gap-2 text-[#EC4899]"
        >
          <Heart className="h-4 w-4 fill-[#F9A8D4] text-[#EC4899]" />
          <Sparkles className="h-4 w-4 text-[#C084FC]" />
          <Heart className="h-4 w-4 fill-[#F9A8D4] text-[#EC4899]" />
        </motion.div>

        {/* Birthday cake illustration */}
        <div className="my-1.5 flex justify-center sm:my-2">
          <CuteBirthdayCake candlesLit={true} />
        </div>

        {/* Exact Welcome Copy */}
        <h1 className="font-handwritten text-4xl leading-tight font-bold text-[#831843] sm:text-5xl">
          {birthdayConfig.welcome.title}
        </h1>

        <p className="mx-auto mt-2.5 max-w-sm text-xs leading-relaxed text-[#5C3144] sm:mt-4 sm:text-base">
          {birthdayConfig.welcome.subtitle}
        </p>

        <p className="mt-2.5 font-handwritten text-lg font-semibold text-[#DB2777] sm:mt-4 sm:text-xl">
          {birthdayConfig.welcome.smallNote}
        </p>

        {/* Primary Mobile-Friendly CTA */}
        <div className="mt-5 sm:mt-7">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onStart}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#F472B6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-300/45 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] sm:min-h-[52px] sm:text-base"
          >
            <span>{birthdayConfig.welcome.ctaText}</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
