"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* ─── Emoji petals that drift upward ─── */
const PETALS = Array.from({ length: 14 }, (_, i) => {
  const symbols = ["🌸", "🌺", "💮", "🪷", "✿", "🌷", "🌹"];
  return {
    id: i,
    symbol: symbols[i % symbols.length],
    left: `${Math.random() * 100}%`,
    size: 14 + Math.random() * 18,
    duration: 14 + Math.random() * 12,
    delay: Math.random() * 16,
    opacity: 0.4 + Math.random() * 0.3,
  };
});

const HEARTS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${8 + Math.random() * 84}%`,
  size: 10 + Math.random() * 12,
  duration: 18 + Math.random() * 10,
  delay: Math.random() * 20,
  opacity: 0.2 + Math.random() * 0.2,
}));

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* ── Background gradient ── */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#fdf6f0] via-[#fce4ec] to-[#f9e8e3]" />

      {/* ── Radial glow ── */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 48%, rgba(212,120,138,0.14) 0%, transparent 70%)",
        }}
      />

      {/* ── Glow rings ── */}
      <div
        className="pointer-events-none fixed w-[380px] h-[380px] md:w-[460px] md:h-[460px] rounded-full border border-[#d4788a]/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animation: "glow-ring 5s ease-in-out infinite" }}
      />
      <div
        className="pointer-events-none fixed w-[540px] h-[540px] md:w-[650px] md:h-[650px] rounded-full border border-[#c9a84c]/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animation: "glow-ring 7s ease-in-out 1s infinite" }}
      />

      {/* ── Flower corner decorations (actual PNGs) ── */}
      <div className="pointer-events-none fixed top-0 left-0 z-10 w-[45vw] max-w-[320px] opacity-70">
        <Image
          src="/flowers-tl.png"
          alt=""
          width={640}
          height={640}
          className="w-full h-auto"
          priority
        />
      </div>
      <div className="pointer-events-none fixed bottom-0 right-0 z-10 w-[45vw] max-w-[320px] opacity-70">
        <Image
          src="/flowers-br.png"
          alt=""
          width={640}
          height={640}
          className="w-full h-auto"
        />
      </div>

      {/* ── Scattered petals overlay (actual PNG) ── */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[5] opacity-25"
        animate={{ y: [0, -15, 0], rotate: [0, 1, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/petals.png"
          alt=""
          fill
          className="object-cover"
        />
      </motion.div>

      {/* ── Emoji drifting petals ── */}
      <div className="pointer-events-none fixed inset-0 z-[15] overflow-hidden">
        {PETALS.map((p) => (
          <span
            key={p.id}
            className="absolute"
            style={{
              left: p.left,
              bottom: "-40px",
              fontSize: `${p.size}px`,
              opacity: p.opacity,
              animation: `drift ${p.duration}s linear ${p.delay}s infinite`,
            }}
          >
            {p.symbol}
          </span>
        ))}
      </div>

      {/* ── Drifting hearts ── */}
      <div className="pointer-events-none fixed inset-0 z-[15] overflow-hidden">
        {HEARTS.map((h) => (
          <span
            key={`h${h.id}`}
            className="absolute text-[#b5465a]"
            style={{
              left: h.left,
              bottom: "-30px",
              fontSize: `${h.size}px`,
              opacity: h.opacity,
              animation: `drift ${h.duration}s linear ${h.delay}s infinite`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      {/* ══════════════════════════════════════
          MAIN CONTENT
         ══════════════════════════════════════ */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 py-12 gap-5">
        {/* Bouquet above the name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-[180px] sm:w-[220px] md:w-[260px]"
          style={{ animation: "float 5s ease-in-out infinite" }}
        >
          <Image
            src="/bouquet.png"
            alt="Pink roses bouquet"
            width={520}
            height={520}
            className="w-full h-auto drop-shadow-lg"
            priority
          />
        </motion.div>

        {/* Her name with an animated heart drawing around it */}
        <div className="relative flex items-center justify-center">
          {/* SVG heart that draws itself */}
          <motion.svg
            viewBox="0 0 340 300"
            className="absolute w-[280px] sm:w-[380px] md:w-[500px] h-auto"
            style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Glow filter */}
            <defs>
              <filter id="heart-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <motion.path
              d="M170 265 C170 265, 30 190, 30 115 C30 60, 80 30, 125 50 C145 58, 160 75, 170 95 C180 75, 195 58, 215 50 C260 30, 310 60, 310 115 C310 190, 170 265, 170 265Z"
              stroke="#b5465a"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#heart-glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 2.5, delay: 0.8, ease: "easeInOut" }}
            />
            {/* Second trace with gold for shimmer */}
            <motion.path
              d="M170 265 C170 265, 30 190, 30 115 C30 60, 80 30, 125 50 C145 58, 160 75, 170 95 C180 75, 195 58, 215 50 C260 30, 310 60, 310 115 C310 190, 170 265, 170 265Z"
              stroke="#c9a84c"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="8 12"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{ duration: 3, delay: 1.5, ease: "easeInOut" }}
            />
          </motion.svg>

          {/* Her name — centered inside the heart */}
          <motion.h1
            className="font-heading font-bold leading-[1.1] tracking-tight relative z-10"
            style={{
              fontSize: "clamp(3.2rem, 12vw, 8.5rem)",
              background:
                "linear-gradient(135deg, #b5465a 0%, #c9a84c 40%, #d4788a 70%, #b5465a 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 6s linear infinite",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          >
            Kashvi
          </motion.h1>
        </div>

        {/* I love you */}
        <motion.p
          className="font-heading italic text-[#b5465a]"
          style={{ fontSize: "clamp(1.3rem, 4vw, 2.6rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          I love you
        </motion.p>

        {/* Pulsing heart */}
        <motion.span
          className="block text-[#b5465a]"
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            animation: "pulse-heart 1.4s ease-in-out infinite",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4, type: "spring", bounce: 0.5 }}
        >
          ❤️
        </motion.span>

        {/* Cute bear */}
        <motion.div
          className="w-[100px] sm:w-[120px] md:w-[140px] mt-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          style={{ animation: "float 6s ease-in-out 1s infinite" }}
        >
          <Image
            src="/bear.png"
            alt="Cute bear with heart"
            width={280}
            height={280}
            className="w-full h-auto drop-shadow-md"
          />
        </motion.div>

        {/* Love envelope */}
        <motion.div
          className="w-[80px] sm:w-[100px] md:w-[110px] mt-1"
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 2.2, type: "spring" }}
        >
          <Image
            src="/envelope.png"
            alt="Love letter"
            width={220}
            height={220}
            className="w-full h-auto drop-shadow-md"
          />
        </motion.div>

        {/* "forever & always" */}
        <motion.p
          className="text-[#7a5c5e] font-light tracking-widest uppercase mt-4"
          style={{
            fontSize: "clamp(0.6rem, 1.5vw, 0.8rem)",
            letterSpacing: "0.25em",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.6 }}
        >
          forever & always
        </motion.p>
      </div>
    </main>
  );
}
