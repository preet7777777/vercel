"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

/* ═══════════════════════════════════════════════════════════════════════════
   📝 EDITABLE CONFIG — change all your text & content here, in one place.
   ═══════════════════════════════════════════════════════════════════════════ */
const CONFIG = {
  /* ── Hero ── */
  hero: {
    name: "Kashvi Tiwari",
    headline: "You said yes.",
    subtitle: "22 June 2026 — the day we chose each other.",
  },

  /* ── Our Story timeline ──
     Edit these entries to tell your story. Add or remove as needed. */
  timeline: [
    {
      date: "Month Year",
      title: "How We Met",
      description:
        "Write the story of how your paths first crossed. The little details that felt ordinary then but mean everything now.",
    },
    {
      date: "Month Year",
      title: "The First Date",
      description:
        "Describe that first real date — the nerves, the laughter, the moment you realised you never wanted it to end.",
    },
    {
      date: "Month Year",
      title: "The Moment I Knew",
      description:
        "There was a single moment, maybe quiet, maybe loud, when you knew she was the one. Tell her about it.",
    },
    {
      date: "22 June 2026",
      title: "The Proposal",
      description:
        "Describe the day you asked — how you planned it, how your heart raced, and the look on her face when she said yes.",
    },
  ],

  /* ── Why I Love You — 6 cards ── */
  reasons: [
    {
      emoji: "✨",
      title: "Your Laugh",
      text: "The way your laugh fills an entire room and makes everything else disappear.",
    },
    {
      emoji: "🌙",
      title: "Your Kindness",
      text: "You treat every soul with warmth — even on the days the world doesn't deserve it.",
    },
    {
      emoji: "🔥",
      title: "Your Ambition",
      text: "Watching you chase your dreams makes me want to be braver, better, more.",
    },
    {
      emoji: "🌸",
      title: "Your Patience",
      text: "The gentle way you wait for me when I need a moment — and the fierce way you pull me back.",
    },
    {
      emoji: "💫",
      title: "Your Eyes",
      text: "I've seen galaxies, but nothing compares to getting lost in your eyes across a crowded room.",
    },
    {
      emoji: "🤍",
      title: "Your Heart",
      text: "The biggest, most beautiful heart I have ever known. I am endlessly lucky it chose me.",
    },
  ],

  /* ── Photo Gallery ──
     Drop your images into /public/photos/ as 1.jpg through 6.jpg.
     Captions appear on hover / below the photo. */
  photos: [
    { src: "/photos/1.jpg", caption: "Caption for photo 1" },
    { src: "/photos/2.jpg", caption: "Caption for photo 2" },
    { src: "/photos/3.jpg", caption: "Caption for photo 3" },
    { src: "/photos/4.jpg", caption: "Caption for photo 4" },
    { src: "/photos/5.jpg", caption: "Caption for photo 5" },
    { src: "/photos/6.jpg", caption: "Caption for photo 6" },
  ],

  /* ── Our Future — dreams cards ── */
  future: {
    paragraphs: [
      "I don't have every answer about what comes next, and honestly, I don't need them. What I know is this: every version of my future has you in it.",
      "I want slow Sunday mornings and spontaneous midnight drives. I want to build something real, something lasting, something ours.",
    ],
    dreams: [
      {
        icon: "✈️",
        title: "Travel the World",
        text: "Cobblestone streets in Europe, temple bells in Kyoto, sunsets we haven't even imagined yet.",
      },
      {
        icon: "🏡",
        title: "Build a Home",
        text: "Not just walls and a roof — a place that smells like chai and sounds like our laughter.",
      },
      {
        icon: "👵🏽",
        title: "Grow Old Together",
        text: "I want to be 80 and still reaching for your hand. Still choosing you, every single day.",
      },
    ],
  },

  /* ── A Letter to You ── */
  letter: {
    salutation: "My dearest Kashvi,",
    body: [
      "If someone told me a few years ago that I'd be writing this — that I'd find a love so sure, so steady, so full of light — I wouldn't have believed them. But here we are.",
      "You walked into my life and rearranged every plan I ever made — and I would not change a single thing. You are the plot twist I never saw coming and the happy ending I always hoped for.",
      "I promise to love you loudly on your best days and quietly on your hardest ones. I promise to keep learning the language of your heart. I promise to always, always choose you.",
      "Thank you for saying yes. Thank you for believing in us. Thank you for being the most extraordinary human I have ever known.",
    ],
    closing: "Forever & always yours,",
    signature: "Preet",
  },

  /* ── Ending ── */
  ending: {
    line: "Forever starts now.",
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

/* ── Scroll-triggered fade-up wrapper ── */
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Floating hearts / petals background ── */
function FloatingElements() {
  const items = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((i) => {
        const size = 12 + Math.random() * 16;
        const left = Math.random() * 100;
        const delay = Math.random() * 14;
        const duration = 14 + Math.random() * 10;
        const isHeart = i % 3 !== 0;
        return (
          <span
            key={i}
            className="absolute text-rose-light"
            style={{
              left: `${left}%`,
              bottom: "-30px",
              fontSize: `${size}px`,
              opacity: 0.18,
              animation: `drift ${duration}s linear ${delay}s infinite`,
            }}
          >
            {isHeart ? "♥" : "✿"}
          </span>
        );
      })}
    </div>
  );
}

/* ── Section heading ── */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <FadeUp>
      <h2 className="font-heading text-4xl md:text-5xl font-semibold text-rose text-center mb-4 tracking-tight">
        {children}
      </h2>
      <div className="mx-auto w-16 h-[2px] bg-gradient-to-r from-rose-light to-gold mb-12" />
    </FadeUp>
  );
}

/* ── Lightbox for gallery ── */
function Lightbox({
  src,
  caption,
  onClose,
}: {
  src: string;
  caption: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative max-w-[90vw] max-h-[85vh]"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={src}
            alt={caption}
            width={1200}
            height={800}
            className="rounded-xl object-contain max-h-[80vh] w-auto"
          />
          <p className="text-center text-white/80 mt-4 font-body text-sm">
            {caption}
          </p>
          <button
            onClick={onClose}
            className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white/20 text-white text-xl flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            ✕
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [lightbox, setLightbox] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  return (
    <>
      <FloatingElements />

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        {/* decorative ring */}
        <div className="absolute w-[min(500px,80vw)] h-[min(500px,80vw)] rounded-full border border-rose-light/20 opacity-40 animate-[float_8s_ease-in-out_infinite]" />

        <motion.h1
          className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold text-gradient leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {CONFIG.hero.name}
        </motion.h1>

        <motion.p
          className="font-heading text-2xl sm:text-3xl md:text-4xl text-rose mt-6 italic"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          {CONFIG.hero.headline}
        </motion.p>

        <motion.p
          className="text-text-light text-base sm:text-lg mt-4 font-light tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          {CONFIG.hero.subtitle}
        </motion.p>

        {/* scroll cue */}
        <motion.div
          className="absolute bottom-10 flex flex-col items-center gap-2 text-rose-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-widest font-light">
            Scroll
          </span>
          <span className="text-2xl animate-[scroll-cue_2s_ease-in-out_infinite]">
            ↓
          </span>
        </motion.div>
      </section>

      {/* ── OUR STORY ── */}
      <section id="our-story" className="relative z-10 py-24 px-6 max-w-3xl mx-auto">
        <SectionHeading>Our Story</SectionHeading>

        <div className="relative">
          {/* timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-rose-light/40 via-gold/30 to-rose-light/40 md:-translate-x-[1px]" />

          {CONFIG.timeline.map((item, i) => (
            <FadeUp key={i} delay={i * 0.15}>
              <div
                className={`relative flex flex-col md:flex-row items-start mb-16 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-gold border-2 border-cream -translate-x-[5px] md:-translate-x-[6px] top-1 z-10" />

                {/* card */}
                <div
                  className={`glass-card p-6 ml-10 md:ml-0 md:w-[45%] ${
                    i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <span className="text-gold text-xs font-semibold uppercase tracking-widest">
                    {item.date}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-rose-deep mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── WHY I LOVE YOU ── */}
      <section
        id="why-i-love-you"
        className="relative z-10 py-24 px-6 bg-gradient-to-b from-cream via-blush to-cream"
      >
        <div className="max-w-5xl mx-auto">
          <SectionHeading>Why I Love You</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONFIG.reasons.map((card, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="glass-card p-8 text-center hover:scale-[1.03] transition-transform duration-300 h-full">
                  <span className="text-4xl block mb-4">{card.emoji}</span>
                  <h3 className="font-heading text-lg font-semibold text-rose-deep mb-2">
                    {card.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section id="gallery" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeading>Us</SectionHeading>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CONFIG.photos.map((photo, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <button
                  onClick={() =>
                    setLightbox({ src: photo.src, caption: photo.caption })
                  }
                  className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer border border-rose-light/10 hover:border-rose-light/40 transition-all duration-300"
                >
                  {/* 
                    📸 PHOTO PLACEHOLDER 
                    Drop your images into /public/photos/ as 1.jpg … 6.jpg.
                    They will load automatically.
                  */}
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />

                  {/* hover caption overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-deep/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-light">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR FUTURE ── */}
      <section
        id="our-future"
        className="relative z-10 py-24 px-6 bg-gradient-to-b from-cream via-blush to-cream"
      >
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeading>Our Future</SectionHeading>

          {CONFIG.future.paragraphs.map((p, i) => (
            <FadeUp key={i} delay={i * 0.15}>
              <p className="text-text-light text-lg md:text-xl leading-relaxed mb-6 font-light">
                {p}
              </p>
            </FadeUp>
          ))}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            {CONFIG.future.dreams.map((dream, i) => (
              <FadeUp key={i} delay={0.3 + i * 0.12}>
                <div className="glass-card p-6 text-center hover:scale-[1.03] transition-transform duration-300">
                  <span className="text-3xl block mb-3">{dream.icon}</span>
                  <h3 className="font-heading text-base font-semibold text-rose-deep mb-2">
                    {dream.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {dream.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── A LETTER TO YOU ── */}
      <section id="letter" className="relative z-10 py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <SectionHeading>A Letter to You</SectionHeading>

          <FadeUp>
            <div className="glass-card p-8 md:p-12">
              <p className="font-heading text-xl text-rose-deep italic mb-6">
                {CONFIG.letter.salutation}
              </p>

              {CONFIG.letter.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-text text-base md:text-lg leading-[1.9] mb-5 font-light"
                >
                  {paragraph}
                </p>
              ))}

              <p className="font-heading text-lg text-rose mt-8 italic">
                {CONFIG.letter.closing}
              </p>
              <p className="font-heading text-2xl text-gradient font-semibold mt-2">
                {CONFIG.letter.signature}
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── ENDING ── */}
      <section
        id="ending"
        className="relative z-10 py-32 px-6 flex flex-col items-center justify-center text-center"
      >
        <FadeUp>
          <p className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-gradient">
            {CONFIG.ending.line}
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <span className="text-5xl mt-8 block animate-[pulse-heart_1.4s_ease-in-out_infinite] text-rose">
            ♥
          </span>
        </FadeUp>

        <FadeUp delay={0.5}>
          <p className="text-text-light text-xs mt-12 tracking-widest uppercase font-light">
            Made with love, for Kashvi
          </p>
        </FadeUp>
      </section>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          caption={lightbox.caption}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
