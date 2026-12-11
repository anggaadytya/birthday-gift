import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { birthdayConfig } from '../../config/birthdayConfig';
import { BloomingFlowerSvg, HeartPadlock } from '../RomanticIllustrations';

interface PinStepProps {
  onSuccess: () => void;
  onUnlockBurst: () => void;
}

export function PinStep({ onSuccess, onUnlockBurst }: PinStepProps) {
  const [digits, setDigits] = useState<string[]>(Array(8).fill(''));
  const [errorVisible, setErrorVisible] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < cleaned.length && index + i < 8; i++) {
        next[index + i] = cleaned[i];
      }
      setDigits(next);
      setErrorVisible(false);
      const focusIdx = Math.min(index + cleaned.length, 7);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);
    setErrorVisible(false);

    if (index < 7) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'Enter') {
      handleVerify();
    }
  };

  const handleVerify = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (unlocked) return;

    const entered = digits.join('');
    if (entered === birthdayConfig.relationshipPin) {
      setErrorVisible(false);
      setUnlocked(true);
      onUnlockBurst();
      window.setTimeout(() => {
        onSuccess();
      }, 1150);
    } else {
      setErrorVisible(true);
      setShaking(true);
      setDigits(Array(8).fill(''));
      window.setTimeout(() => {
        setShaking(false);
        inputRefs.current[0]?.focus();
      }, 480);
    }
  };

  const pinComplete = digits.every((d) => d !== '');

  return (
    <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-10 pb-16 sm:py-8">
      <div className="relative w-full max-w-md rounded-3xl border border-[#FBCFE8] bg-white/90 px-4 py-5 text-center shadow-[0_20px_50px_-15px_rgba(244,114,182,0.28)] backdrop-blur-md sm:max-w-lg sm:px-9 sm:py-9">
        <div className="pointer-events-none absolute -top-4 -right-2 animate-float-bob">
          <BloomingFlowerSvg
            petalColor="#FBCFE8"
            centerColor="#FDE047"
            className="h-11 w-11 sm:h-12 sm:w-12"
          />
        </div>

        {/* Heart Padlock (compact on mobile so even error state never scrolls) */}
        <div className="flex justify-center [&>div>svg]:h-24 [&>div>svg]:w-24 sm:[&>div>svg]:h-32 sm:[&>div>svg]:w-32">
          <HeartPadlock unlocked={unlocked} shaking={shaking} />
        </div>

        {/* Prompt Text */}
        <h2 className="mt-1 font-handwritten text-3xl font-bold text-[#831843] sm:text-4xl">
          {birthdayConfig.pinScreen.title}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5C3144] sm:mt-2 sm:text-base">
          {birthdayConfig.pinScreen.prompt}
        </p>
        <p className="mt-1.5 text-[11px] font-semibold tracking-wide text-[#DB2777] sm:text-xs">
          {birthdayConfig.pinScreen.instruction} (DDMMYYYY)
        </p>

        {/* 8-Box PIN Input */}
        <form onSubmit={handleVerify} className="mt-4 sm:mt-6">
          <motion.div
            animate={shaking ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.42 }}
            className="flex items-center justify-center gap-1 sm:gap-2"
          >
            {digits.map((digit, idx) => (
              <div key={idx} className="flex items-center">
                <input
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  maxLength={8}
                  value={digit}
                  aria-label={`Digit PIN ke-${idx + 1}`}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className={`h-11 w-8 rounded-xl border-2 text-center text-base font-bold transition-all focus:outline-none sm:h-14 sm:w-11 sm:text-xl ${
                    errorVisible
                      ? 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]'
                      : unlocked
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                        : digit
                          ? 'border-[#EC4899] bg-[#FFF0F5] text-[#831843]'
                          : 'border-[#FBCFE8] bg-[#FFFDF9] text-[#4A2535] focus:border-[#EC4899] focus:ring-2 focus:ring-[#F9A8D4]/50'
                  }`}
                />
                {(idx === 1 || idx === 3) && (
                  <span
                    aria-hidden="true"
                    className="mx-0.5 text-xs font-bold text-[#F472B6] sm:mx-1 sm:text-sm"
                  >
                    /
                  </span>
                )}
              </div>
            ))}
          </motion.div>

          {/* Error or Success Feedback */}
          <AnimatePresence mode="wait">
            {errorVisible && (
              <motion.div
                key="pin-error"
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-3.5 rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] px-3 py-2 text-center sm:mt-5 sm:px-4 sm:py-3"
              >
                <p className="text-[11px] font-bold text-[#BE123C] sm:text-sm">
                  {birthdayConfig.pinScreen.errorTitle}
                </p>
                <p className="mt-0.5 text-[11px] text-[#9F1239] sm:text-xs">
                  {birthdayConfig.pinScreen.errorSubtitle}
                </p>
              </motion.div>
            )}

            {unlocked && (
              <motion.div
                key="pin-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3.5 rounded-2xl border border-pink-200 bg-[#FFF0F5] px-3 py-2 text-center sm:mt-5 sm:px-4 sm:py-3"
              >
                <p className="text-xs font-semibold text-[#BE185D] sm:text-sm">
                  Yeay! sayanggg beneran inget tanggal spesial kita! 💗✨
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 sm:mt-6">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              disabled={unlocked}
              className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] sm:min-h-[52px] sm:text-base ${
                pinComplete
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#C084FC] shadow-pink-300/45'
                  : 'bg-[#F472B6] shadow-pink-200/40'
              }`}
            >
              {unlocked ? 'Membuka Kejutan... 🎀' : birthdayConfig.pinScreen.ctaText}
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  );
}
