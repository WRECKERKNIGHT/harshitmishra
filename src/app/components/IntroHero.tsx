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
      <svg className="intro-face-svg" viewBox="0 0 240 260" role="img" aria-label="Animated portrait of Harshit Mishra">
        <defs>
          <linearGradient id="intro-face-skin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe2ca" />
            <stop offset="0.46" stopColor="#f3bd96" />
            <stop offset="1" stopColor="#d98d68" />
          </linearGradient>
          <linearGradient id="intro-face-hair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#33283f" />
            <stop offset="0.55" stopColor="#16121f" />
            <stop offset="1" stopColor="#09070d" />
          </linearGradient>
          <radialGradient id="intro-face-cheek">
            <stop offset="0" stopColor="#ff6f93" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ff6f93" stopOpacity="0" />
          </radialGradient>
          <pattern id="intro-face-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#050505" opacity="0.15" />
          </pattern>
        </defs>

        <path d="M38 260c4-35 36-54 82-54s78 19 82 54Z" fill="#0c0912" stroke="#050505" strokeWidth="4" />
        <path d="M64 251c10-15 28-24 56-24" fill="none" stroke="#2b2438" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 164v43c5 7 35 7 40 0v-43Z" fill="#d68f6b" stroke="#050505" strokeWidth="3.5" />
        <path d="M101 171c8 8 30 8 38 0v12c-10 7-28 7-38 0Z" fill="#a95c40" opacity="0.34" />
        <path d="M95 202c9 11 17 16 25 16s16-5 25-16l9 14c-11 12-22 18-34 18s-23-6-34-18Z" fill="#ff1694" stroke="#050505" strokeWidth="3.5" />
        <path d="M105 206c4 6 10 9 15 9s11-3 15-9" fill="none" stroke="#ffd0e3" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M120 222v38" fill="none" stroke="#2b2438" strokeWidth="3" />

        <ellipse cx="69" cy="122" rx="11" ry="20" fill="url(#intro-face-skin)" stroke="#050505" strokeWidth="3.5" />
        <ellipse cx="171" cy="122" rx="11" ry="20" fill="url(#intro-face-skin)" stroke="#050505" strokeWidth="3.5" />
        <path d="M67 117c3-4 6-5 8-3M67 129c3 4 6 4 8 2M169 117c2-2 5-1 7 3M169 129c2 2 5 2 7-2" fill="none" stroke="#a95c40" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <circle cx="171" cy="143" r="4.5" fill="none" stroke="#f4f1e8" strokeWidth="2.5" />
        <circle cx="171" cy="138" r="2" fill="#f4f1e8" />

        <path d="M63 106c-9-49 14-83 57-83 40 0 65 30 64 73 0 18-4 37-11 54l-12-22c4-19 4-35-1-49-7-20-21-31-42-31-22 0-37 13-44 34-4 14-3 30 2 47l-13 12Z" fill="url(#intro-face-hair)" stroke="#050505" strokeWidth="4" strokeLinejoin="round" />
        <path d="M74 91c0-42 20-68 47-68s47 26 47 68c0 42-19 81-47 81s-47-39-47-81Z" fill="url(#intro-face-skin)" stroke="#050505" strokeWidth="4" />
        <path d="M121 23c27 0 47 26 47 68 0 42-19 81-47 81Z" fill="#8c4f38" opacity="0.12" />
        <path d="M75 122c3 29 21 51 45 51s42-22 45-51c-8 20-23 32-45 32s-37-12-45-32Z" fill="#8c4f38" opacity="0.14" />
        <ellipse cx="103" cy="74" rx="22" ry="12" fill="#ffe9d8" opacity="0.46" />
        <path d="M82 120c-4 19 3 35 12 45" fill="none" stroke="#ffe9d8" strokeWidth="4" strokeLinecap="round" opacity="0.32" />

        <path d="M76 79c-2-36 17-59 47-59 29 0 49 22 49 53 0 15-4 29-11 41-3-19-9-33-20-42-15-12-36-13-53-4-7 4-12 10-15 18-1 1-2 0-2-7Z" fill="url(#intro-face-hair)" stroke="#050505" strokeWidth="4" strokeLinejoin="round" />
        <path d="M76 84c-4 9-5 19-3 30M165 86c4 9 5 18 3 29" fill="none" stroke="#16121f" strokeWidth="7" strokeLinecap="round" />
        <path d="M94 39c11-10 27-14 41-8" fill="none" stroke="#594b74" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        <path d="M84 51c-8 9-13 20-14 33" fill="none" stroke="#3a2e4a" strokeWidth="4" strokeLinecap="round" />
        <path d="M77 93c-2 11-1 22 2 32M163 94c2 10 1 21-2 31" fill="none" stroke="#050505" strokeWidth="4" strokeLinecap="round" />

        <path d="M86 107c7-7 17-8 25-2" fill="none" stroke="#1a1323" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M129 105c8-6 18-5 25 2" fill="none" stroke="#1a1323" strokeWidth="4.5" strokeLinecap="round" />

        <path d="M85 123c5-10 19-13 28-4 4 4 4 11-1 15-9 7-22 3-27-6-1-2-1-4 0-5Z" fill="#fffdf7" stroke="#15101c" strokeWidth="3" />
        <path d="M127 119c8-9 22-7 27 3 2 4 2 9-2 13-8 6-21 3-25-6-1-4-1-7 0-10Z" fill="#fffdf7" stroke="#15101c" strokeWidth="3" />
        <path d="M85 121c7-8 20-10 27-2" fill="none" stroke="#15101c" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M129 119c8-6 19-5 25 2" fill="none" stroke="#15101c" strokeWidth="3.5" strokeLinecap="round" />

        <motion.g style={{ x: eyeX, y: eyeY }}>
          <circle cx="101" cy="126" r="7" fill="#7b4a28" />
          <circle cx="101" cy="126" r="3.7" fill="#0a0710" />
          <circle cx="103.2" cy="123.4" r="2.2" fill="#fffdf7" />
          <circle cx="140" cy="126" r="6.6" fill="#7b4a28" />
          <circle cx="140" cy="126" r="3.5" fill="#0a0710" />
          <circle cx="142" cy="123.6" r="2" fill="#fffdf7" />
        </motion.g>

        <path d="M117 108c-2 13-3 24 1 31" fill="none" stroke="#ffe1c8" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        <path d="M120 126c-2 10-4 18 0 23 3 4 8 4 11 1" fill="none" stroke="#b36f52" strokeWidth="3" strokeLinecap="round" />
        <path d="M113 148c4 2 8 2 12 0" fill="none" stroke="#8c4f38" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="121" cy="143" rx="5" ry="3" fill="#ffe0c8" opacity="0.7" />

        <ellipse cx="88" cy="145" rx="14" ry="8" fill="url(#intro-face-cheek)" />
        <ellipse cx="152" cy="145" rx="14" ry="8" fill="url(#intro-face-cheek)" />

        <path d="M102 163c11 6 25 6 36 0-2 12-9 20-18 20s-16-8-18-20Z" fill="#b34c64" stroke="#5f2533" strokeWidth="3" strokeLinejoin="round" />
        <path d="M105 166c9 4 21 4 30 0" fill="none" stroke="#7a3042" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M112 176c5 2 11 2 16 0" fill="none" stroke="#f58ca0" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M101 162c-3 1-5 3-6 6M139 162c3 1 5 3 6 6" fill="none" stroke="#5f2533" strokeWidth="2.5" strokeLinecap="round" />

        <ellipse cx="120" cy="184" rx="16" ry="7" fill="#ffe3ce" opacity="0.35" />
        <path d="M82 132c8 4 18 5 27 3" fill="none" stroke="#050505" strokeWidth="1.5" opacity="0.08" />
        <path d="M74 108c0 0 45-17 91 0 0 0 8 36-45 57-53-21-46-57-46-57Z" fill="url(#intro-face-dots)" opacity="0.24" />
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
