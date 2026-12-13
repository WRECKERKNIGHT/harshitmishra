import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";

const WORDS = ["HARSHIT", "MISHRA!"];
const ROLES = ["AI SYSTEMS BUILDER", "FULL-STACK DEV", "AUTOMATION ENGINEER", "PRODUCT DESIGNER"];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!?";

function IntroInkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let width = 0;
    let height = 0;
    let grid = 28;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grid = width < 620 ? 34 : 28;
      if (reduce) paint(0);
    };

    const paint = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0014;
      for (let x = grid / 2; x < width + grid; x += grid) {
        for (let y = grid / 2; y < height + grid; y += grid) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const pull = reduce || dist > 210 ? 0 : 1 - dist / 210;
          const wave = reduce ? 0.5 : Math.sin(t + x * 0.045 + y * 0.035) * 0.5 + 0.5;
          const radius = 0.9 + pull * 2.6 + wave * 0.45;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = pull > 0.05
            ? "rgba(255,22,148," + (0.1 + pull * 0.34).toFixed(3) + ")"
            : "rgba(0,0,0," + (0.07 + wave * 0.07).toFixed(3) + ")";
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;
      paint(time);
      raf = requestAnimationFrame(loop);
    };

    const move = (event: PointerEvent) => {
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    resize();

    if (reduce) {
      pointer.x = width / 2;
      pointer.y = height / 2;
      paint(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvasRef} className="intro-ink" aria-hidden="true" />;
}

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
      setDisplay(step > 6 ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      step += 1;
      if (step > 7 && timer.current !== null) {
        window.clearInterval(timer.current);
        timer.current = null;
        setDisplay(char);
      }
    }, 42);
  };

  return (
    <motion.span
      className="intro-letter"
      initial={reduce ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: "105%", rotate: 14 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.18 + index * 0.042 }}
      onPointerEnter={scramble}
      onFocus={scramble}
    >
      {display}
    </motion.span>
  );
}

function IntroFace({ turnX, turnY, lookX, lookY }: {
  turnX: MotionValue<number>;
  turnY: MotionValue<number>;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
}) {
  const driftX = useTransform(lookX, [-1, 1], [-4, 4]);
  const driftY = useTransform(lookY, [-1, 1], [-3, 3]);

  return (
    <motion.div
      className="intro-face"
      style={{ rotateX: turnX, rotateY: turnY, transformPerspective: 760, transformStyle: "preserve-3d" }}
    >
      <motion.img
        className="intro-face-photo"
        src="/harshit_real_portrait.png"
        alt="Harshit Mishra"
        draggable={false}
        style={{ x: driftX, y: driftY }}
      />
    </motion.div>
  );
}

export function IntroHero() {
  const reduce = !!useReducedMotion();
  const [role, setRole] = useState(ROLES[0]);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 170, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 170, damping: 22 });
  const faceTurnX = useMotionValue(0);
  const faceTurnY = useMotionValue(0);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const faceSpringX = useSpring(faceTurnX, { stiffness: 120, damping: 17 });
  const faceSpringY = useSpring(faceTurnY, { stiffness: 120, damping: 17 });

  useEffect(() => {
    if (reduce) return;
    let index = 0;
    let scramble = 0;
    const rotate = window.setInterval(() => {
      index = (index + 1) % ROLES.length;
      const target = ROLES[index];
      window.clearInterval(scramble);
      let step = 0;
      scramble = window.setInterval(() => {
        setRole([...target].map((char, i) => (
          char === " " ? " " : i < step ? target[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        )).join(""));
        step += 1;
        if (step > target.length) {
          window.clearInterval(scramble);
          setRole(target);
        }
      }, 34);
    }, 2800);

    return () => {
      window.clearInterval(rotate);
      window.clearInterval(scramble);
    };
  }, [reduce]);

  const goToHero = () => document.getElementById("hero")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2));
    rotateY.set(nx * 3.2);
    rotateX.set(-ny * 2.2);
    faceTurnY.set(nx * 16);
    faceTurnX.set(-ny * 12);
    lookX.set(nx);
    lookY.set(ny);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    faceTurnX.set(0);
    faceTurnY.set(0);
    lookX.set(0);
    lookY.set(0);
  };

  return (
    <>
      <motion.section
        id="intro"
        className="intro-hero"
        aria-labelledby="intro-title"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: springX, rotateY: springY, transformPerspective: 1100 }}
      >
        <IntroInkCanvas />
        <div className="intro-frame" aria-hidden="true" />

        <div className="intro-copy">
          <div className="intro-eyebrow"><span className="intro-status" /> SYSTEM ONLINE // BUILD LOG 026</div>

          <h1 id="intro-title" className="intro-title" aria-label="Harshit Mishra">
            {WORDS.map((word, wordIndex) => (
              <span key={word} className={`intro-line intro-line--${wordIndex}`} aria-hidden="true">
                {[...word].map((char, charIndex) => (
                  <ScrambleLetter key={`${char}-${charIndex}`} char={char} index={wordIndex * 7 + charIndex} />
                ))}
              </span>
            ))}
          </h1>

          <div className="intro-role">
            <span className="intro-role-label">ACTIVE ROLE</span>
            <span className="intro-role-text">{role}</span>
          </div>

          <p className="intro-blurb">
            17-year-old builder from Darbhanga. I design and ship <strong>intelligent systems</strong> — AI integrations, full-stack platforms and automation that actually run in production.
          </p>

          <div className="intro-actions">
            <button type="button" className="clay-btn intro-cta" onClick={goToHero}>
              EXPLORE THE BUILDS <span className="intro-arrow">↘</span>
            </button>
            <a className="clay-btn clay-btn-secondary" href="https://github.com/WRECKERKNIGHT" target="_blank" rel="noopener noreferrer">
              GITHUB <span className="intro-arrow">↗</span>
            </a>
          </div>

          <div className="intro-stats" aria-label="Quick facts">
            <span><i /> 17 Y/O BUILDER</span>
            <span><i /> SHIP &gt; SLEEP</span>
            <span><i /> BUILT IN DARBHANGA</span>
          </div>
        </div>

        <div className="intro-art" aria-hidden="true">
          <svg className="intro-burst" viewBox="0 0 200 200">
            <path d="M100 2 112 25 132 9 135 35 161 27 154 52 180 51 168 74 192 84 170 99 191 115 165 123 176 148 150 145 151 172 128 158 119 191 101 167 83 192 75 160 51 174 51 148 24 154 34 128 7 119 30 101 7 85 33 76 21 52 47 56 45 29 70 43 80 9 96 31Z" />
          </svg>
          <div className="intro-ring intro-ring--one" />
          <div className="intro-ring intro-ring--two" />
          <div className="intro-core">
            <IntroFace turnX={faceSpringX} turnY={faceSpringY} lookX={lookX} lookY={lookY} />
          </div>
          <div className="intro-scan" />
          <div className="intro-orbit intro-orbit--a" />
          <div className="intro-orbit intro-orbit--b" />
          <div className="intro-orbit intro-orbit--c" />
          <div className="intro-sticker intro-sticker--a">NO SLEEP<br /><b>// SHIP</b></div>
          <div className="intro-sticker intro-sticker--b">100%<br />IN BROWSER</div>
          <div className="intro-sticker intro-sticker--c">EST. 2026<br />✦ WRECKERKNIGHT</div>
          <svg className="intro-scribble" viewBox="0 0 100 60" fill="none">
            <path d="M4 46C24 8 57 4 88 18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="m74 8 16 11-13 13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="intro-feed">SYS_FEED: ACTIVE // LAT 25.5° N // HZ 60.0</div>
        </div>

        <div className="intro-scroll" aria-hidden="true"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
      </motion.section>

      <div className="intro-ticker" aria-hidden="true">
        <div className="intro-ticker-track">
          <span>AI INTEGRATIONS <b>✦</b> PRODUCT DESIGNER <b>✦</b> SYSTEMS AUTOMATION <b>✦</b> CHATBOT WORKFLOWS <b>✦</b> NEXT.JS RAPID MVPS <b>✦</b></span>
          <span>AI INTEGRATIONS <b>✦</b> PRODUCT DESIGNER <b>✦</b> SYSTEMS AUTOMATION <b>✦</b> CHATBOT WORKFLOWS <b>✦</b> NEXT.JS RAPID MVPS <b>✦</b></span>
        </div>
      </div>
    </>
  );
}
