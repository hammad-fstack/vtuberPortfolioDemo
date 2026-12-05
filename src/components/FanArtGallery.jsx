import { motion } from 'framer-motion';
import { Expand, Sparkles, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SectionHeading } from './ui/SectionHeading';

export function FanArtGallery() {
  const { fanArt } = siteContent;
  const [selectedArt, setSelectedArt] = useState(null);
  const [submitInfoOpen, setSubmitInfoOpen] = useState(false);
  const lightboxRef = useRef(null);
  const submitDialogRef = useRef(null);

  // Sync native modal <dialog> with selectedArt state
  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (selectedArt) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedArt]);

  // Sync native modal <dialog> for "Submit Fan Art" info
  useEffect(() => {
    const dialog = submitDialogRef.current;
    if (!dialog) return;
    if (submitInfoOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [submitInfoOpen]);

  // Fallback light-dismiss for browsers lacking `closedby="any"`
  const handleDialogPointerFallback = (e, closeFn) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const dialog = e.currentTarget;
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) closeFn();
  };

  return (
    <section id="fanart" tabIndex={-1} aria-labelledby="fanart-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="fanart-heading"
          eyebrow={fanArt.eyebrow}
          title={fanArt.heading}
          subtitle={fanArt.subtitle}
        />

        {/* Masonry Columns Layout */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-4">
          {fanArt.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="break-inside-avoid"
            >
              <Card className="group overflow-hidden p-3">
                <button
                  type="button"
                  onClick={() => setSelectedArt(item)}
                  aria-label={`Open ${item.label}: ${item.title} by ${item.artist}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-accent-cyan)] rounded-xl"
                >
                  <div className="relative">
                    <ImagePlaceholder
                      label={item.label}
                      size={item.size}
                      aspectRatio={item.aspectRatio}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </ImagePlaceholder>
                  </div>
                  <div className="mt-3 px-1">
                    <p className="font-display text-sm font-bold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-accent-cyan)]">
                      {item.artist}
                    </p>
                  </div>
                </button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Submit Fan Art Button */}
        <div className="mt-10 flex justify-center">
          <Button size="lg" variant="secondary" onClick={() => setSubmitInfoOpen(true)}>
            <Upload className="h-4 w-4 text-[var(--color-accent-pink)]" aria-hidden="true" />
            {fanArt.submitButtonLabel}
          </Button>
        </div>
      </div>

      {/* Native Lightbox Modal (<dialog>) */}
      <dialog
        ref={lightboxRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        onClose={() => setSelectedArt(null)}
        onClick={(e) => handleDialogPointerFallback(e, () => setSelectedArt(null))}
        className="vt-dialog w-[min(92vw,44rem)]"
      >
        {selectedArt && (
          <div className="p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h1 id="lightbox-title" className="font-display text-xl font-bold text-white">
                  {selectedArt.title}
                </h1>
                <p className="text-sm text-[var(--color-accent-cyan)]">
                  {fanArt.artistPrefix} {selectedArt.artist}
                </p>
              </div>
              <button
                type="button"
                autofocus
                aria-label="Close lightbox"
                onClick={() => setSelectedArt(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ImagePlaceholder
              label={selectedArt.label}
              size={selectedArt.size}
              aspectRatio={selectedArt.aspectRatio}
              className="max-h-[65dvh]"
            />
          </div>
        )}
      </dialog>

      {/* Native Submit Fan Art Info Modal (<dialog>) */}
      <dialog
        ref={submitDialogRef}
        closedby="any"
        aria-labelledby="submit-art-title"
        onClose={() => setSubmitInfoOpen(false)}
        onClick={(e) => handleDialogPointerFallback(e, () => setSubmitInfoOpen(false))}
        className="vt-dialog w-[min(92vw,30rem)]"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-neon-gradient text-white">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <h1 id="submit-art-title" className="font-display text-lg font-bold text-white">
                {fanArt.submitModalTitle}
              </h1>
            </div>
            <button
              type="button"
              autofocus
              aria-label="Close fan art submission info"
              onClick={() => setSubmitInfoOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {fanArt.submitModalBody}
          </p>
          <div className="mt-4 rounded-xl border border-[var(--color-accent-purple)]/30 bg-[var(--color-accent-purple)]/10 px-4 py-2.5 text-center font-mono text-sm font-semibold text-[var(--color-accent-cyan)]">
            {fanArt.artTag}
          </div>
          <div className="mt-5 flex justify-end">
            <Button size="sm" onClick={() => setSubmitInfoOpen(false)}>
              {fanArt.submitModalCloseLabel}
            </Button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
