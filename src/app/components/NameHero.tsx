import { motion, useReducedMotion } from "motion/react";

export function NameHero() {
  const reduce = !!useReducedMotion();

  return (
    <main className="name-hero" aria-label="Harshit Mishra">
      <div className="name-hero-bg" aria-hidden="true">
        <div className="name-hero-orb name-hero-orb--a" />
        <div className="name-hero-orb name-hero-orb--b" />
        <div className="name-hero-orb name-hero-orb--c" />
        <div className="name-hero-grid" />
        <div className="name-hero-noise" />
      </div>

      <motion.h1
        className="name-hero-title"
        initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="name-hero-line">HARSHIT</span>
        <span className="name-hero-line name-hero-line--accent">MISHRA</span>
      </motion.h1>
    </main>
  );
}
