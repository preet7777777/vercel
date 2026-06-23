"use client";

import { motion } from "framer-motion";

/* ─── Flower petals that drift upward endlessly ─── */
const PETALS = Array.from({ length: 20 }, (_, i) => {
  const symbols = ["🌸", "🌺", "💮", "🪷", "✿", "❀", "🌷", "💐", "🌹", "🪻"];
  return {
    id: i,
    symbol: symbols[i % symbols.length],
    left: `${Math.random() * 100}%`,
    size: 14 + Math.random() * 20,
    duration: 12 + Math.random() * 14,
    delay: Math.random() * 16,
    opacity: 0.35 + Math.random() * 0.35,
  };
});

/* ─── Tiny sparkle hearts floating gently ─── */
const HEARTS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${5 + Math.random() * 90}%`,
  size: 10 + Math.random() * 14,
  duration: 16 + Math.random() * 10,
  delay: Math.random() * 18,
  opacity: 0.2 + Math.random() * 0.25,
}));

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* ── Background gradient ── */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#fdf6f0] via-[#fce4ec] to-[#f9e8e3]" />

      {/* ── Soft radial glow behind the text ── */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,120,138,0.18) 0%, transparent 70%)",
        }}
      />

      {/* ── Decorative glow rings ── */}
      <div
        className="pointer-events-none fixed w-[420px] h-[420px] rounded-full border border-[#d4788a]/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animation: "glow-ring 5s ease-in-out infinite" }}
      />
      <div
        className="pointer-events-none fixed w-[600px] h-[600px] rounded-full border border-[#c9a84c]/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animation: "glow-ring 7s ease-in-out 1s infinite" }}
      />

      {/* ── Drifting flower petals ── */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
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

      {/* ── Tiny floating hearts ── */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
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

      {/* ── Main content ── */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6">
        {/* Her name */}
        <motion.h1
          className="font-heading font-bold leading-[1.1] tracking-tight"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 9rem)",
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
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Kashvi
        </motion.h1>

        {/* I love you */}
        <motion.p
          className="font-heading italic text-rose mt-4"
          style={{ fontSize: "clamp(1.4rem, 4vw, 2.8rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          I love you
        </motion.p>

        {/* Animated heart */}
        <motion.span
          className="block mt-8 text-rose"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4rem)",
            animation: "pulse-heart 1.4s ease-in-out infinite",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2, type: "spring", bounce: 0.5 }}
        >
          ❤️
        </motion.span>

        {/* Small subtitle */}
        <motion.p
          className="text-[#7a5c5e] font-light tracking-widest uppercase mt-8"
          style={{ fontSize: "clamp(0.65rem, 1.6vw, 0.85rem)", letterSpacing: "0.25em" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
        >
          forever & always
        </motion.p>
      </div>
    </main>
  );
}
