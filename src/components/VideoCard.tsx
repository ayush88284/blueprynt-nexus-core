import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Play, X } from "lucide-react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { setScrollLocked } from "@/components/motion/SmoothScroll";
import type { Video } from "@/data/site";
import { useDialogFocus } from "@/hooks/use-dialog-focus";

const src = (slug: string) => `/videos/${slug}.mp4`;
const poster = (slug: string) => `/videos/${slug}.jpg`;

/** Muted looping preview that only plays while on screen (poster only for reduced-motion users). */
const PreviewVideo = ({ video, className }: { video: Video; className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div className={cn("absolute inset-0 bg-gradient-to-b", video.tint, className)}>
      {!failed && (
        <video
          ref={ref}
          className="h-full w-full object-cover"
          src={src(video.slug)}
          poster={poster(video.slug)}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
        />
      )}
      {failed && <div className="absolute inset-0 bp-grid opacity-60" />}
    </div>
  );
};

export const VideoLightbox = ({ video, onClose }: { video: Video | null; onClose: () => void }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useDialogFocus(!!video, [dialogRef], onClose, closeRef);

  useEffect(() => {
    if (!video) return;
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [video]);

  return createPortal(
    <AnimatePresence>
      {video && (
        <motion.div
          ref={dialogRef}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#0b0c0f]/90 p-4 pt-20 text-[#f5f3ee] backdrop-blur-xl md:pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${video.brand}: ${video.title}`}
        >
          <motion.div
            className="relative my-auto flex w-full max-w-5xl flex-col items-center gap-6 md:flex-row md:items-center md:gap-8"
            initial={{ scale: 0.92, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              className={cn(
                "rounded-2xl border border-white/10 bg-black",
                video.orientation === "landscape" ? "aspect-video w-full max-w-3xl" : "aspect-[9/16] max-h-[62svh] md:max-h-[78vh]",
              )}
              src={src(video.slug)}
              poster={poster(video.slug)}
              controls
              autoPlay
              playsInline
            />
            <div className="max-w-md text-center md:text-left">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">{video.niche}</p>
              <h3 className="mt-3 font-display text-3xl font-light md:text-4xl">{video.brand}</h3>
              <p className="mt-1 text-lg text-white/60 md:text-xl">{video.title}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground md:mt-5">{video.description}</p>
            </div>
          </motion.div>
          <button
            ref={closeRef}
            onClick={onClose}
            className="fixed right-4 top-4 z-10 rounded-full border border-white/15 bg-[#0b0c0f]/60 p-3 text-white transition hover:border-white/50 md:right-5 md:top-5"
            aria-label="Close video"
          >
            <X className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

/** Vertical reel card with 3D tilt; click to watch with sound. */
const VideoCard = ({ video, onOpen, className }: { video: Video; onOpen: (v: Video) => void; className?: string }) => {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 200, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 200, damping: 22 });
  const glareX = useTransform(mx, (v) => `${v * 100}%`);
  const glareY = useTransform(my, (v) => `${v * 100}%`);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.12), transparent 50%)`);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(video)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn(
        "group relative w-full overflow-hidden rounded-[1.25rem] bg-[#11131a] text-left text-white outline-none ring-1 ring-white/10 transition-shadow duration-500 hover:ring-white/25 focus-visible:ring-2 focus-visible:ring-primary",
        video.orientation === "landscape" ? "aspect-video" : "aspect-[9/16]",
        className,
      )}
      aria-label={`Play ${video.brand}: ${video.title}`}
    >
      <PreviewVideo video={video} className="transition-transform duration-700 group-hover:scale-105" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
        <span className="truncate rounded-full bg-black/35 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white/80 backdrop-blur sm:px-2.5 sm:text-[10px] sm:tracking-[0.14em]">
          {video.niche}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 sm:h-9 sm:w-9 backdrop-blur transition-all duration-500 group-hover:bg-white group-hover:text-black">
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
        <p className="font-display text-lg font-normal leading-tight text-white sm:text-xl">{video.brand}</p>
        <p className="mt-0.5 text-xs leading-snug text-white/65 sm:text-sm">{video.title}</p>
      </div>
    </motion.button>
  );
};

export default VideoCard;
