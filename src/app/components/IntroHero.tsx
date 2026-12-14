import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const WORDS = ["HARSHIT", "MISHRA"];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!?";
const TICKER_ROWS = [
  { text: "FULL-STACK DEV  ✦  AI SYSTEMS  ✦  AUTOMATION  ✦  SHIP > SLEEP  ✦  ", tone: "yellow" },
  { text: "WRECKERKNIGHT  ✦  DARBHANGA → WORLD  ✦  BUILD IN PUBLIC  ✦  NEXT.JS  ✦  ", tone: "ink" },
  { text: "PRODUCT DESIGN  ✦  CHATBOT WORKFLOWS  ✦  RAPID MVPS  ✦  OPEN TO WORK  ✦  ", tone: "pink" },
  { text: "PYTHON  ✦  TYPESCRIPT  ✦  SYSTEMS THAT SHIP  ✦  NO SLEEP  ✦  ", tone: "paper" },
  { text: "AI INTEGRATIONS  ✦  FULL-STACK DEV  ✦  AUTOMATION  ✦  CREATIVE BUILDER  ✦  ", tone: "blue" },
  { text: "SHIP > SLEEP  ✦  WRECKERKNIGHT  ✦  DARBHANGA → WORLD  ✦  AI SYSTEMS  ✦  ", tone: "ink" },
  { text: "NEXT.JS  ✦  PRODUCT DESIGN  ✦  BUILD IN PUBLIC  ✦  OPEN TO WORK  ✦  ", tone: "yellow" },
  { text: "AUTOMATION  ✦  CHATBOT WORKFLOWS  ✦  RAPID MVPS  ✦  FULL-STACK DEV  ✦  ", tone: "pink" },
  { text: "SYSTEMS THAT SHIP  ✦  PYTHON  ✦  TYPESCRIPT  ✦  WRECKERKNIGHT  ✦  ", tone: "paper" },
  { text: "DARBHANGA → WORLD  ✦  AI INTEGRATIONS  ✦  CREATIVE BUILDER  ✦  NO SLEEP  ✦  ", tone: "blue" },
  { text: "FULL-STACK DEV  ✦  AI SYSTEMS  ✦  AUTOMATION  ✦  SHIP > SLEEP  ✦  ", tone: "ink" },
  { text: "OPEN TO WORK  ✦  NEXT.JS  ✦  BUILD IN PUBLIC  ✦  PRODUCT DESIGN  ✦  ", tone: "yellow" },
] as const;

function ScrambleLetter({ char, index }: { char: string; index: number }) {
  const reduce = !!useReducedMotion();
  const [display, setDisplay] = useState(char);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearInterval(timer.current);
  }, []);

  const scramble = () => {
    if (reduce) return;
    if (timer.current !== null) window.clearInterval(timer.current);
    let step = 0;
    timer.current = window.setInterval(() => {
      setDisplay(step > 5 ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      step += 1;
      if (step > 6 && timer.current !== null) {
        window.clearInterval(timer.current);
        timer.current = null;
        setDisplay(char);
      }
    }, 38);
  };

  return (
    <motion.span
      className="intro-letter"
      initial={reduce ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: "110%", rotate: 10 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 340, damping: 20, delay: 0.25 + index * 0.035 }}
      onPointerEnter={scramble}
      onFocus={scramble}
    >
      {display}
    </motion.span>
  );
}

export function IntroHero() {
  const reduce = !!useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 140, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 140, damping: 20 });

  const goToHero = () => document.getElementById("hero")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    rotateY.set(nx * 2.2);
    rotateX.set(-ny * 1.6);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="intro"
      className="intro-hero"
      aria-labelledby="intro-title"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="intro-ticker-wall" aria-hidden="true">
        {TICKER_ROWS.map((row, i) => (
          <div key={i} className={`intro-ticker-row intro-ticker-row--${row.tone} ${i % 2 === 0 ? "is-forward" : "is-reverse"}`}>
            <div className="intro-ticker-row-track">
              <span>{row.text.repeat(4)}</span>
              <span aria-hidden="true">{row.text.repeat(4)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="intro-veil" aria-hidden="true" />

      <motion.div
        className="intro-poster"
        style={{ rotateX: springX, rotateY: springY, transformPerspective: 1200 }}
        initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="intro-poster-inner">
          <div className="intro-corner intro-corner--tl" aria-hidden="true" />
          <div className="intro-corner intro-corner--tr" aria-hidden="true" />
          <div className="intro-corner intro-corner--bl" aria-hidden="true" />
          <div className="intro-corner intro-corner--br" aria-hidden="true" />

          <div className="intro-eyebrow">
            <span className="intro-status" />
            <span>PORTFOLIO 2026 // DARBHANGA → WORLD</span>
          </div>

          <p className="intro-kicker">17-YEAR-OLD BUILDER WHO SHIPS</p>

          <h1 id="intro-title" className="intro-title" aria-label="Harshit Mishra">
            {WORDS.map((word, wordIndex) => (
              <span key={word} className={`intro-line intro-line--${wordIndex}`} aria-hidden="true">
                {[...word].map((char, charIndex) => (
                  <ScrambleLetter key={`${char}-${charIndex}`} char={char} index={wordIndex * 8 + charIndex} />
                ))}
              </span>
            ))}
          </h1>

          <div className="intro-meta">
            <span className="intro-meta-tag intro-meta-tag--ink">FULL-STACK DEV</span>
            <span className="intro-meta-tag intro-meta-tag--pink">AI SYSTEMS</span>
            <span className="intro-meta-tag intro-meta-tag--yellow">AUTOMATION</span>
          </div>

          <p className="intro-sub">
            I build <mark>intelligent systems</mark> that actually run in production.
          </p>

          <div className="intro-actions">
            <button type="button" className="clay-btn intro-cta" onClick={goToHero}>
              SEE THE WORK <span className="intro-arrow" aria-hidden="true">↓</span>
            </button>
            <a className="clay-btn clay-btn-secondary" href="https://github.com/WRECKERKNIGHT" target="_blank" rel="noopener noreferrer">
              GITHUB <span className="intro-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="intro-stamp" aria-hidden="true">
          <span>OPEN</span>
          <span>TO WORK</span>
        </div>
      </motion.div>

      <div className="intro-scroll" aria-hidden="true">
        <span>SCROLL</span>
        <span className="intro-scroll-line" />
        <span>↓</span>
      </div>
    </section>
  );
}
