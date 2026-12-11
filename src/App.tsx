/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, Heart } from 'lucide-react';
import { useState } from 'react';
import { AmbientRomanticLayer } from './components/AmbientRomanticLayer';
import { MusicPlayer } from './components/MusicPlayer';
import { CelebrationStep } from './components/steps/CelebrationStep';
import { FinalWishStep } from './components/steps/FinalWishStep';
import { LetterStep } from './components/steps/LetterStep';
import { MemoriesStep } from './components/steps/MemoriesStep';
import { PinStep } from './components/steps/PinStep';
import { WelcomeStep } from './components/steps/WelcomeStep';

type SurpriseStep = 1 | 2 | 3 | 4 | 5 | 6;

const STEP_BG_CLASS: Record<SurpriseStep, string> = {
  1: 'from-[#FFF0F5] via-[#FFE4EE] to-[#FAF5FF]',
  2: 'from-[#FFE4EE] via-[#FDF2F8] to-[#F3E8FF]',
  3: 'from-[#FFE4EE] via-[#FFF0F5] to-[#FFFDF9]',
  4: 'from-[#FFF5F8] via-[#FAF5FF] to-[#FFFDF9]',
  5: 'from-[#FFF0F5] via-[#FCE7F3] to-[#FFFDF9]',
  6: 'from-[#FFE4EE] via-[#FBCFE8]/55 to-[#EDE9FE]',
};

export default function App() {
  const [step, setStep] = useState<SurpriseStep>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [musicStartSignal, setMusicStartSignal] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const triggerBurst = () => {
    setBurstKey((prev) => prev + 1);
  };

  const goToStep = (nextStep: SurpriseStep) => {
    setIsTransitioning(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setStep(nextStep);
      setIsTransitioning(false);
    }, 260);
  };

  const handleStartSurprise = () => {
    // Mulai musik romantis setelah interaksi tombol pertama
    setMusicStartSignal((prev) => prev + 1);
    triggerBurst();
    goToStep(2);
  };

  const handleBack = () => {
    if (step > 1) {
      goToStep((step - 1) as SurpriseStep);
    }
  };

  const handleReplay = () => {
    triggerBurst();
    goToStep(1);
  };

  const isGalleryStep = step === 4;

  return (
    <div
      className={`relative w-full overflow-x-hidden bg-gradient-to-b transition-colors duration-700 ${
        isGalleryStep ? 'min-h-dvh pb-24' : 'h-dvh overflow-hidden'
      } ${STEP_BG_CLASS[step]}`}
    >
      {/* Ambient Floating Hearts, Petals, Stars & Confetti */}
      <AmbientRomanticLayer
        burstKey={burstKey}
        intense={step === 3 || step === 6}
      />

      {/* Discreet floating back button when past step 1 (tanpa header bar) */}
      {step > 1 && step < 6 && (
        <button
          type="button"
          onClick={handleBack}
          aria-label="Kembali ke halaman sebelumnya"
          className="fixed top-3 left-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#FBCFE8] bg-white/85 text-[#9D174D] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#FFF0F5] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#EC4899] sm:top-4 sm:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Sweet Page Loading Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key="sweet-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-[#FFF0F5]/65 backdrop-blur-xs"
          >
            <motion.div
              animate={{ scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/95 px-5 py-3 shadow-lg"
            >
              <Heart className="h-6 w-6 fill-[#EC4899] text-[#EC4899]" />
              <span className="font-handwritten text-lg font-semibold text-[#9D174D]">
                Loading surprise...
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Multi-Step Stage (One step rendered at a time with smooth Fade + Scale) */}
      <main
        className={`relative z-10 flex w-full justify-center ${
          isGalleryStep ? 'min-h-dvh items-start' : 'h-dvh items-center'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {step === 1 && <WelcomeStep onStart={handleStartSurprise} />}
            {step === 2 && (
              <PinStep
                onSuccess={() => goToStep(3)}
                onUnlockBurst={triggerBurst}
              />
            )}
            {step === 3 && (
              <CelebrationStep
                onNext={() => goToStep(4)}
                onCelebrationBurst={triggerBurst}
              />
            )}
            {step === 4 && <MemoriesStep onNext={() => goToStep(5)} />}
            {step === 5 && (
              <LetterStep
                onNext={() => goToStep(6)}
                onOpenEnvelopeBurst={triggerBurst}
              />
            )}
            {step === 6 && (
              <FinalWishStep
                onReplay={handleReplay}
                onFinalBurst={triggerBurst}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Chatbot-style Music Player Popup */}
      <MusicPlayer shouldStartSignal={musicStartSignal} />
    </div>
  );
}
