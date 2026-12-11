import { AnimatePresence, motion } from 'motion/react';
import { Heart, MailOpen, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { birthdayConfig } from '../../config/birthdayConfig';
import { BloomingFlowerSvg, ButterflySvg } from '../RomanticIllustrations';

interface LetterStepProps {
  onNext: () => void;
  onOpenEnvelopeBurst: () => void;
}

export function LetterStep({ onNext, onOpenEnvelopeBurst }: LetterStepProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const fullText = birthdayConfig.letter.content;
  const isTypingDone = typedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen) return;
    if (typedCount >= fullText.length) return;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 2, fullText.length));
    }, 24);
    return () => window.clearTimeout(timer);
  }, [isOpen, typedCount, fullText.length]);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpenEnvelopeBurst();
  };

  return (
    <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-12 pb-16 sm:py-8">
      <div className="flex max-h-full w-full max-w-lg flex-col items-center text-center">
        <div className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
          <MailOpen className="h-3.5 w-3.5" />
          <span>From My Heart</span>
        </div>
        <h2 className="shrink-0 font-handwritten text-3xl font-bold text-[#831843] sm:text-5xl">
          {birthdayConfig.letter.heading}
        </h2>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-6 flex w-full flex-col items-center sm:mt-8"
            >
              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Buka amplop surat cinta"
                className="group relative flex h-56 w-full max-w-sm flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-[#F9A8D4] bg-gradient-to-br from-[#FBCFE8] via-[#FFE4EE] to-[#F9A8D4] p-6 shadow-[0_22px_50px_-15px_rgba(236,72,153,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899] sm:h-60"
              >
                <svg
                  viewBox="0 0 360 220"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L180 125 L360 0"
                    fill="#FCE7F3"
                    stroke="#F472B6"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M0 220 L140 112 M360 220 L220 112"
                    stroke="#F472B6"
                    strokeWidth="2"
                    opacity="0.65"
                  />
                </svg>

                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative z-10 mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] to-[#BE185D] text-white shadow-lg ring-4 ring-white/70"
                >
                  <Heart className="h-7 w-7 fill-current" />
                </motion.div>

                <span className="relative z-10 mt-5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#9D174D] shadow-xs">
                  {birthdayConfig.letter.envelopeLabel}
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-4 flex max-h-[calc(100dvh-165px)] w-full flex-col rounded-3xl border border-[#FBCFE8] bg-[#FFFDF9] p-5 text-left shadow-[0_22px_55px_-15px_rgba(236,72,153,0.28)] sm:mt-5 sm:max-h-[calc(100dvh-190px)] sm:p-8"
            >
              <div className="pointer-events-none absolute -top-4 -left-2">
                <BloomingFlowerSvg petalColor="#F9A8D4" className="h-10 w-10 sm:h-12 sm:w-12" />
              </div>
              <div className="pointer-events-none absolute -top-3 -right-2">
                <ButterflySvg className="h-9 w-9 sm:h-10 sm:w-10" />
              </div>

              <div className="mb-2.5 flex shrink-0 items-center justify-between border-b border-[#FCE7F3] pb-2">
                <span className="font-handwritten text-xl font-bold text-[#BE185D] sm:text-2xl">
                  To: {birthdayConfig.partnerName} ♡
                </span>
                {!isTypingDone && (
                  <button
                    type="button"
                    onClick={() => setTypedCount(fullText.length)}
                    className="rounded-full bg-[#FFF0F5] px-3 py-1 text-[11px] font-medium text-[#DB2777] hover:bg-[#FCE7F3] sm:text-xs"
                  >
                    Tampilkan Semua
                  </button>
                )}
              </div>

              {/* Letter body fits cleanly inside card without outer page scroll */}
              <div className="min-h-0 flex-1 overflow-y-auto pr-1 whitespace-pre-line text-[13px] leading-relaxed text-[#4A2535] sm:text-base">
                {fullText.slice(0, typedCount)}
                {!isTypingDone && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#EC4899] align-middle" />
                )}
              </div>

              <div className="mt-3 flex shrink-0 items-center justify-end gap-1.5 font-handwritten text-xl font-semibold text-[#DB2777] sm:text-2xl">
                <Sparkles className="h-4 w-4 text-[#F472B6]" />
                <span>— {birthdayConfig.senderName}</span>
              </div>

              <div className="mt-4 shrink-0 sm:mt-5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onNext}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#F472B6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-300/45 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] sm:min-h-[52px] sm:text-base"
                >
                  {birthdayConfig.letter.ctaText}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
