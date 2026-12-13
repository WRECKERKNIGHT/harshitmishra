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
  const eyeX = useTransform(lookX, [-1, 1], [-4.5, 4.5]);
  const eyeY = useTransform(lookY, [-1, 1], [-3.5, 3.5]);

  return (
    <motion.div
      className="intro-face"
      style={{ rotateX: turnX, rotateY: turnY, transformPerspective: 760, transformStyle: "preserve-3d" }}
    >
      <svg className="intro-face-svg" viewBox="0 0 240 260" role="img" aria-label="Animated monkey mascot portrait">
        <defs>
          <linearGradient id="intro-monkey-fur" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#63493d" />
            <stop offset="0.48" stopColor="#3a2922" />
            <stop offset="1" stopColor="#17100d" />
          </linearGradient>
          <linearGradient id="intro-monkey-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6d7b8" />
            <stop offset="0.54" stopColor="#e4b487" />
            <stop offset="1" stopColor="#c98a60" />
          </linearGradient>
          <linearGradient id="intro-monkey-muzzle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe6cb" />
            <stop offset="1" stopColor="#e6b78c" />
          </linearGradient>
          <linearGradient id="intro-monkey-eye" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6c261" />
            <stop offset="1" stopColor="#a95e1c" />
          </linearGradient>
          <radialGradient id="intro-monkey-cheek">
            <stop offset="0" stopColor="#ff8061" stopOpacity="0.42" />
            <stop offset="1" stopColor="#ff8061" stopOpacity="0" />
          </radialGradient>
          <pattern id="intro-monkey-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#050505" opacity="0.12" />
          </pattern>
        </defs>

        <path d="M32 260c5-37 41-58 88-58s83 21 88 58Z" fill="#0c0912" stroke="#050505" strokeWidth="4" />
        <path d="M60 252c10-16 31-25 60-25" fill="none" stroke="#2b2438" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 160v49c6 7 34 7 40 0v-49Z" fill="#3a2821" stroke="#050505" strokeWidth="3.5" />
        <path d="M102 170c7 6 29 6 36 0v13c-9 6-27 6-36 0Z" fill="#1b1210" opacity="0.42" />
        <path d="M93 202c10 12 19 18 27 18s17-6 27-18l9 14c-12 12-23 18-36 18s-24-6-36-18Z" fill="#ff1694" stroke="#050505" strokeWidth="3.5" />
        <path d="M104 208c4 6 10 9 16 9s12-3 16-9" fill="none" stroke="#ffd0e3" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M120 224v36" fill="none" stroke="#2b2438" strokeWidth="3" />
        <path d="M106 233c10 7 18 7 28 0" fill="none" stroke="#d4a84f" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />

        <circle cx="56" cy="125" r="29" fill="url(#intro-monkey-fur)" stroke="#050505" strokeWidth="4" />
        <circle cx="184" cy="125" r="29" fill="url(#intro-monkey-fur)" stroke="#050505" strokeWidth="4" />
        <circle cx="56" cy="125" r="16" fill="url(#intro-monkey-face)" stroke="#050505" strokeWidth="3" />
        <circle cx="184" cy="125" r="16" fill="url(#intro-monkey-face)" stroke="#050505" strokeWidth="3" />
        <path d="M48 121c4-5 8-6 11-3M48 133c4 5 8 5 11 2M181 121c3-3 7-2 10 3M181 133c3 3 7 3 10-2" fill="none" stroke="#a96648" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <circle cx="184" cy="151" r="5" fill="none" stroke="#f4f1e8" strokeWidth="2.5" />
        <circle cx="184" cy="145" r="2" fill="#f4f1e8" />

        <path d="M68 94c0-48 23-77 52-77s52 29 52 77c0 37-11 66-28 84-9 10-18 14-24 14s-15-4-24-14c-17-18-28-47-28-84Z" fill="url(#intro-monkey-fur)" stroke="#050505" strokeWidth="4" />
        <path d="M91 27c8-11 18-16 29-16 12 0 22 5 29 16-8-4-18-6-29-6s-21 2-29 6Z" fill="#241813" stroke="#050505" strokeWidth="2.5" />
        <path d="M103 21c6-10 21-10 27 0-4-2-9-3-13-3s-10 1-14 3Z" fill="#7a5a49" opacity="0.8" />
        <path d="M70 83c-8-8-13-18-13-29l14 8-4-17 13 9-1-15 13 11" fill="none" stroke="#241813" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M170 83c8-8 13-18 13-29l-14 8 4-17-13 9 1-15-13 11" fill="none" stroke="#241813" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M120 34c-20 0-36 12-42 29-10 28-7 60 11 81 8 10 20 16 31 16s23-6 31-16c18-21 21-53 11-81-6-17-22-29-42-29Z" fill="url(#intro-monkey-face)" stroke="#050505" strokeWidth="3" />
        <path d="M124 34c17 1 31 12 36 28 9 28 6 59-11 79-8 10-19 16-29 17 8-4 15-10 21-18 15-21 17-52 8-78-4-12-14-22-25-28Z" fill="#a96648" opacity="0.16" />
        <ellipse cx="101" cy="73" rx="23" ry="12" fill="#ffe9d3" opacity="0.38" />
        <path d="M84 113c-5 20 2 38 12 49" fill="none" stroke="#ffe9d3" strokeWidth="4" strokeLinecap="round" opacity="0.27" />
        <path d="M79 125c-6 6-9 15-8 24 1 7 4 13 8 18M161 125c6 6 9 15 8 24-1 7-4 13-8 18" fill="none" stroke="#241813" strokeWidth="5" strokeLinecap="round" />

        <path d="M79 103c9-8 22-8 31 0" fill="none" stroke="#241813" strokeWidth="6" strokeLinecap="round" />
        <path d="M130 103c9-8 22-8 31 0" fill="none" stroke="#241813" strokeWidth="6" strokeLinecap="round" />
        <path d="M84 100c7-5 17-5 24 0M132 100c7-5 17-5 24 0" fill="none" stroke="#7a5a49" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

        <path d="M82 121c6-12 22-15 31-5 4 4 3 11-2 15-9 7-23 3-29-6-1-2-1-4 0-4Z" fill="#fff9ef" stroke="#15100e" strokeWidth="3" />
        <path d="M127 116c8-10 24-7 31 5 1 2 1 5 0 7-6 10-20 13-29 5-4-4-5-11-2-17Z" fill="#fff9ef" stroke="#15100e" strokeWidth="3" />
        <path d="M82 119c8-9 21-10 29-2M128 116c8-6 21-5 28 3" fill="none" stroke="#15100e" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M86 139c7 3 15 3 21-1M134 138c6 4 14 4 21 1" fill="none" stroke="#a96648" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

        <motion.g style={{ x: eyeX, y: eyeY }}>
          <circle cx="101" cy="124" r="7.6" fill="url(#intro-monkey-eye)" />
          <circle cx="101" cy="124" r="3.9" fill="#0b0708" />
          <circle cx="103.4" cy="121.2" r="2.4" fill="#fff9ef" />
          <circle cx="140" cy="124" r="7.4" fill="url(#intro-monkey-eye)" />
          <circle cx="140" cy="124" r="3.8" fill="#0b0708" />
          <circle cx="142.2" cy="121.4" r="2.2" fill="#fff9ef" />
        </motion.g>

        <path d="M82 135c0-20 17-35 38-35s38 15 38 35c0 24-17 41-38 41s-38-17-38-41Z" fill="url(#intro-monkey-muzzle)" stroke="#a96648" strokeWidth="2.5" opacity="0.98" />
        <path d="M103 140c5-4 29-4 34 0 3 3 2 8-2 10-6 3-24 3-30 0-4-2-5-7-2-10Z" fill="#a96648" stroke="#4a281b" strokeWidth="2.5" />
        <ellipse cx="112" cy="144" rx="2.6" ry="1.7" fill="#4a281b" />
        <ellipse cx="128" cy="144" rx="2.6" ry="1.7" fill="#4a281b" />
        <path d="M120 150v8" fill="none" stroke="#8c5138" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M97 159c7 8 16 12 23 12s16-4 23-12" fill="none" stroke="#5c2f1f" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M111 172c5 2 13 2 18 0" fill="none" stroke="#ffd9bc" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        <path d="M96 156c-3 1-5 3-6 6M144 156c3 1 5 3 6 6" fill="none" stroke="#5c2f1f" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="88" cy="147" rx="14" ry="8" fill="url(#intro-monkey-cheek)" />
        <ellipse cx="152" cy="147" rx="14" ry="8" fill="url(#intro-monkey-cheek)" />

        <path d="M167 97c8 24 5 51-9 70-7 9-16 16-25 20" fill="none" stroke="#38b6ff" strokeWidth="5" strokeLinecap="round" opacity="0.26" />
        <path d="M73 100c-6 22-3 46 9 64" fill="none" stroke="#ff1694" strokeWidth="4" strokeLinecap="round" opacity="0.16" />
        <path d="M94 57c8-7 18-10 28-9M146 57c-6-4-12-6-19-7" fill="none" stroke="#7a5a49" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
        <path d="M74 108c0 0 46-18 92 0 0 0 8 38-46 59-54-21-46-59-46-59Z" fill="url(#intro-monkey-dots)" opacity="0.16" />
      </svg>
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
