import { AnimatePresence, motion } from 'motion/react';
import { Heart, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { birthdayConfig, type MemoryItem } from '../../config/birthdayConfig';
import { BloomingFlowerSvg, CuteTeddyBadge } from '../RomanticIllustrations';

interface MemoriesStepProps {
  onNext: () => void;
}

// 7 columns x 6 rows matrix forming an unmistakable ❤️ Heart silhouette
const HEART_MATRIX: number[][] = [
  [0, 1, 1, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
];

function EmptyKeepsakeArtwork({
  label,
  accentColor,
  compact = false,
}: {
  label: string;
  accentColor: string;
  compact?: boolean;
}) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center p-2 text-center"
      style={{
        background: `linear-gradient(135deg, #FFF5F8 0%, ${accentColor}30 100%)`,
      }}
    >
      <Heart
        className={
          compact
            ? 'h-3.5 w-3.5 fill-[#F9A8D4] text-[#EC4899]'
            : 'h-7 w-7 fill-[#FBCFE8] text-[#EC4899]'
        }
      />
      {!compact && (
        <span className="mt-2 font-handwritten text-lg font-semibold text-[#831843]">
          {label}
        </span>
      )}
    </div>
  );
}

function MemoryFrameCard({
  item,
  index,
  onPreviewPhoto,
}: {
  item: MemoryItem;
  index: number;
  onPreviewPhoto: (src: string, caption: string) => void;
}) {
  const rotationClass =
    index % 2 === 0 ? '-rotate-1 hover:rotate-0' : 'rotate-1 hover:rotate-0';

  const renderPhoto = (roundedClass: string) => {
    if (!item.imageUrl) {
      return (
        <div
          className={`aspect-[4/3] w-full overflow-hidden border border-pink-100 ${roundedClass}`}
        >
          <EmptyKeepsakeArtwork
            label={item.dateLabel}
            accentColor={item.accentColor}
          />
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onPreviewPhoto(item.imageUrl, item.caption)}
        aria-label={`Lihat foto ${item.caption}`}
        className={`group relative block aspect-[4/3] w-full overflow-hidden border border-pink-100 focus-visible:outline-2 focus-visible:outline-[#EC4899] ${roundedClass}`}
      >
        <img
          src={item.imageUrl}
          alt={item.caption}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </button>
    );
  };

  if (item.frameStyle === 'polaroid') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: index * 0.1 }}
        className={`relative rounded-xl border border-[#FBCFE8] bg-white p-3 pb-5 shadow-md transition-transform duration-200 ${rotationClass}`}
      >
        {renderPhoto('rounded-lg')}
        <p className="mt-3 font-handwritten text-xl leading-snug font-semibold text-[#6D2845]">
          {item.caption}
        </p>
        <p className="mt-0.5 text-[11px] text-[#9D6B82]">{item.dateLabel}</p>
      </motion.div>
    );
  }

  if (item.frameStyle === 'floral') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: index * 0.1 }}
        className="relative rounded-2xl border-2 border-[#F9A8D4] bg-[#FFFDF9] p-4 shadow-md"
      >
        <div className="pointer-events-none absolute -top-4 -left-4">
          <BloomingFlowerSvg petalColor="#FBCFE8" className="h-10 w-10" />
        </div>
        <div className="pointer-events-none absolute -right-4 -bottom-4">
          <BloomingFlowerSvg petalColor="#DDD6FE" className="h-10 w-10" />
        </div>

        {renderPhoto('rounded-xl')}
        <p className="mt-3 text-center font-handwritten text-xl font-semibold text-[#6D2845]">
          {item.caption}
        </p>
      </motion.div>
    );
  }

  if (item.frameStyle === 'heart') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: index * 0.1 }}
        className="relative flex flex-col items-center rounded-2xl border border-[#FECDD3] bg-white p-4 shadow-md"
      >
        <div className="mb-1 flex items-center gap-1 text-xs font-medium text-[#DB2777]">
          <Heart className="h-3.5 w-3.5 fill-[#F472B6]" />
          <span>{item.dateLabel}</span>
        </div>
        <div
          className="relative mt-1 flex h-44 w-44 items-center justify-center overflow-hidden border-4 border-[#F472B6] shadow-inner"
          style={{
            clipPath:
              'path("M88 158 C88 158, 12 110, 12 56 C12 28, 34 10, 58 10 C72 10, 82 18, 88 28 C94 18, 104 10, 118 10 C142 10, 164 28, 164 56 C164 110, 88 158, 88 158 Z")',
          }}
        >
          {item.imageUrl ? (
            <button
              type="button"
              onClick={() => onPreviewPhoto(item.imageUrl, item.caption)}
              aria-label={`Lihat foto ${item.caption}`}
              className="group h-full w-full focus-visible:outline-none"
            >
              <img
                src={item.imageUrl}
                alt={item.caption}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          ) : (
            <EmptyKeepsakeArtwork
              label="Sweet Memory"
              accentColor={item.accentColor}
            />
          )}
        </div>
        <p className="mt-2 text-center font-handwritten text-xl font-semibold text-[#6D2845]">
          {item.caption}
        </p>
      </motion.div>
    );
  }

  // Scrapbook style
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className={`relative rounded-xl border border-[#DDD6FE] bg-[#FAF5FF] p-4 pt-6 shadow-md transition-transform duration-200 ${rotationClass}`}
    >
      <div
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-xs bg-[#FBCFE8]/85 shadow-2xs"
      />
      <div className="pointer-events-none absolute -right-2 -bottom-2">
        <CuteTeddyBadge className="h-11 w-11" />
      </div>

      {renderPhoto('rounded-lg border-2 border-dashed border-[#C084FC]')}
      <p className="mt-3 pr-8 font-handwritten text-xl font-semibold text-[#581C87]">
        {item.caption}
      </p>
    </motion.div>
  );
}

export function MemoriesStep({ onNext }: MemoriesStepProps) {
  const [preview, setPreview] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  const memories = birthdayConfig.memories.items;
  const collageSlots = birthdayConfig.memories.heartCollagePhotos;
  let activeTileCounter = 0;

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-12 pb-16 sm:px-6">
      {/* Section Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#DB2777] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Sweet Moments</span>
        </div>
        <h2 className="mt-1 font-handwritten text-4xl font-bold text-[#831843] sm:text-5xl">
          {birthdayConfig.memories.heading}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#6D4155] sm:text-sm">
          {birthdayConfig.memories.subheading}
        </p>
      </div>

      {/* 4 Aesthetic Photo Frames (Read-only, diatur dari birthdayConfig.ts) */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {memories.map((item, idx) => (
          <MemoryFrameCard
            key={item.id}
            item={item}
            index={idx}
            onPreviewPhoto={(src, caption) => setPreview({ src, caption })}
          />
        ))}
      </div>

      {/* Special Heart-Shaped Photo Collage (LOVE ❤️) */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-10 rounded-3xl border border-[#FBCFE8] bg-white/95 p-5 text-center shadow-[0_20px_50px_-15px_rgba(244,114,182,0.25)] sm:p-8"
      >
        <h3 className="mb-4 font-handwritten text-3xl font-bold text-[#831843]">
          Us, Shaped in Love ❤️
        </h3>

        {/* 7x6 Heart Matrix */}
        <div className="mx-auto max-w-[330px] sm:max-w-[420px]">
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {HEART_MATRIX.flatMap((row, rIdx) =>
              row.map((cell, cIdx) => {
                if (cell === 0) {
                  return (
                    <div
                      key={`empty-${rIdx}-${cIdx}`}
                      aria-hidden="true"
                      className="aspect-square"
                    />
                  );
                }

                const slot = collageSlots[activeTileCounter % collageSlots.length];
                activeTileCounter += 1;

                if (!slot.imageUrl) {
                  return (
                    <div
                      key={`heart-cell-${rIdx}-${cIdx}`}
                      className="aspect-square overflow-hidden rounded-md border border-[#F9A8D4]/80 bg-[#FFF5F8] shadow-2xs sm:rounded-lg"
                    >
                      <EmptyKeepsakeArtwork
                        label={slot.label}
                        accentColor={slot.tintHex}
                        compact
                      />
                    </div>
                  );
                }

                return (
                  <button
                    key={`heart-cell-${rIdx}-${cIdx}`}
                    type="button"
                    onClick={() =>
                      setPreview({
                        src: slot.imageUrl,
                        caption: birthdayConfig.memories.heartCollageCaption,
                      })
                    }
                    aria-label={`Lihat foto kenangan ${slot.label}`}
                    className="group relative aspect-square overflow-hidden rounded-md border border-[#F9A8D4]/80 bg-[#FFF5F8] shadow-2xs transition-transform duration-150 hover:z-10 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#EC4899] sm:rounded-lg"
                  >
                    <img
                      src={slot.imageUrl}
                      alt={`Kenangan ${slot.label}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })
            )}
          </div>
        </div>

        <p className="mt-6 font-handwritten text-2xl font-semibold text-[#9D174D] sm:text-3xl">
          “{birthdayConfig.memories.heartCollageCaption}”
        </p>
      </motion.div>

      {/* Next Step Button */}
      <div className="mx-auto mt-8 max-w-md">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onNext}
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#F472B6] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-pink-300/45 transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D]"
        >
          Lanjut ke Surat Buat Kamu 💌
        </motion.button>
      </div>

      {/* Read-only Photo Zoom Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2535]/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-white p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Tutup foto"
                className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#831843] shadow-sm"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={preview.src}
                alt={preview.caption}
                className="max-h-[68dvh] w-full rounded-2xl object-cover"
              />
              <p className="mt-3 text-center font-handwritten text-2xl font-semibold text-[#831843]">
                {preview.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
