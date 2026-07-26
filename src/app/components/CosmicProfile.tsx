import { motion } from "motion/react";
import { Sparkles, Star, ShieldAlert } from "lucide-react";
import { TiltCard } from "./TiltCard";

export function CosmicProfile() {
  return (
    <section id="cosmic-profile" className="relative py-28 px-6 md:px-12 overflow-hidden border-b-[6px] border-black dark:border-white transition-colors duration-300">
      
      {/* Decorative dot matrix matrix background */}
      <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10" style={{ backgroundImage: "radial-gradient(circle, #000 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }} />

      <div className="max-w-6xl mx-auto relative">
        <div className="section-ghost-num right-0 top-0 text-black/5 dark:text-white/5 select-none">01B</div>

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="mb-14 relative z-10 text-center lg:text-left"
        >
          <div className="plasma-pill mb-5 w-fit font-bold uppercase border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] bg-[#FFDE47] text-black mx-auto lg:mx-0">
            Developer Dossier
          </div>
          
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.8rem)] font-black leading-[0.9] text-black dark:text-white">
            COSMIC BUILDER<br />
            <span className="bg-[#38b6ff] text-white px-4 py-1.5 rotate-[-1.5deg] inline-block border-[3.5px] border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] mt-2">
              PROFILE BOARD
            </span>
          </h2>
          
          <p className="font-body font-semibold text-black/60 dark:text-zinc-400 max-w-md text-sm leading-relaxed mt-5 mx-auto lg:mx-0">
            Hover and tilt the dossier card in 3D to explore the active developer blueprint specifications.
          </p>
        </motion.div>

        {/* Main Profile Card Container */}
        <div className="flex justify-center items-center relative z-10 w-full">
          
          {/* Neon Glow Backdrops */}
          <div className="absolute -inset-1 rounded-[30px] bg-gradient-to-r from-[#ff1694] via-[#38b6ff] to-[#FFDE47] opacity-20 blur-xl group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-pulse pointer-events-none" />

          <TiltCard 
            className="w-full max-w-4xl neo-card bg-white dark:bg-zinc-900 border-[4px] md:border-[5px] border-black dark:border-white p-2.5 md:p-5 rounded-3xl shadow-[10px_10px_0px_#000] dark:shadow-[10px_10px_0px_#fff] hover:shadow-[16px_16px_0px_#000] dark:hover:shadow-[16px_16px_0px_#fff] transition-all duration-300"
            max={10}
            perspective={1200}
          >
            {/* Pop-art badge header decoration */}
            <div className="absolute top-4 left-4 bg-black text-white dark:bg-white dark:text-black font-accent text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-black z-30 select-none flex items-center gap-1.5 shadow-[2px_2px_0px_#38b6ff]">
              <Sparkles size={10} className="text-[#FFDE47] animate-pulse" />
              BUILD_CORE_NODE // OK
            </div>

            {/* Slide Image Rendering */}
            <div className="w-full h-auto rounded-2xl border-[3px] border-black dark:border-white overflow-hidden bg-white select-none">
              <img 
                src="/harshit_cosmic_avatar.jpg" 
                alt="Harshit Cosmic Developer Profile Board" 
                className="w-full h-auto object-cover"
              />
            </div>
          </TiltCard>
        </div>

        {/* Comic speech bubbles decoration block */}
        <div className="hidden lg:flex items-center justify-between mt-12 gap-8 relative z-10">
          <div className="flex items-center gap-2 font-accent text-[10px] font-black uppercase text-black/55 dark:text-zinc-500">
            <Star size={12} className="text-[#FFDE47] fill-[#FFDE47]" />
            COSMIC SPECIFICATION PLATFORM VOL. III
          </div>
          <div className="flex items-center gap-2 font-accent text-[10px] font-black uppercase text-black/55 dark:text-zinc-500">
            SYSTEM ENGINE STABILITY: 99.8% VERIFIED
            <ShieldAlert size={12} className="text-[#ff1694]" />
          </div>
        </div>

      </div>
    </section>
  );
}
