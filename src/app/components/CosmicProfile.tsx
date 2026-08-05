import { motion } from "motion/react";
import { Sparkles, Cpu, Satellite, Radio, Compass, Eye, Zap } from "lucide-react";
import { TiltCard } from "./TiltCard";

export function CosmicProfile() {
  return (
    <section id="cosmic-profile" className="relative py-28 px-6 md:px-12 overflow-hidden border-b-[6px] border-black dark:border-white transition-colors duration-300">
      
      {/* Decorative dot matrix pop-art background */}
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
          <div className="plasma-pill mb-5 w-fit font-bold uppercase border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] bg-[#FFE600] text-black mx-auto lg:mx-0">
            Developer Dossier
          </div>
          
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.8rem)] font-black leading-[0.9] text-black dark:text-white">
            COSMIC BUILDER<br />
            <span className="bg-[#FF007F] text-white px-4 py-1.5 rotate-[-1.5deg] inline-block border-[3.5px] border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] mt-2 sketch-border">
              PROFILE BOARD
            </span>
          </h2>
          
          <p className="font-body font-semibold text-black/60 dark:text-zinc-400 max-w-md text-sm leading-relaxed mt-5 mx-auto lg:mx-0">
            Hover and tilt the custom profile dashboard in 3D to explore the active developer blueprint.
          </p>
        </motion.div>

        {/* Main Neubrutalist Profile Card Container */}
        <div className="flex justify-center items-center relative z-10 w-full">
          
          {/* Neon Glow backdrop lights */}
          <div className="absolute -inset-1.5 rounded-[32px] bg-gradient-to-r from-[#FF007F] via-[#00E5FF] to-[#FFE600] opacity-25 blur-xl group-hover:opacity-45 transition duration-1000 animate-pulse pointer-events-none" />

          <TiltCard 
            className="w-full max-w-5xl bg-[#1A365D] p-4 md:p-8 rounded-3xl shadow-[10px_10px_0px_#000] hover:shadow-[14px_14px_0px_#000] transition-all duration-300 relative text-white text-left"
            max={8}
            perspective={1400}
          >
            {/* Absolute hand-drawn sketched border layer background frame */}
            <div className="absolute inset-0 border-[5px] border-black rounded-3xl pointer-events-none z-0 sketch-border" />
            {/* Header board title ribbon */}
            <div className="border-b-[4px] border-black pb-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 select-none">
              <h3 className="font-display text-2xl md:text-3.5xl tracking-wider text-[#FFE600] uppercase leading-none">
                COSMIC DEVELOPER PROFILE // EST. 17 YRS
              </h3>
              <span className="font-mono text-[9px] font-black text-[#00E5FF] tracking-widest uppercase bg-black/40 border border-black px-2 py-0.5 rounded">
                VOL. III [CITE: 18, 20]
              </span>
            </div>

            {/* Split layout: Profile Left & Telemetries Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Profile Left Column */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                
                {/* Yellow Pop-Art Frame wrapping Halftone Portrait */}
                <motion.div 
                  whileHover={{ scale: 1.025, rotate: -1.5 }}
                  className="bg-[#FFE600] border-[4px] border-black p-4 rounded-xl shadow-[4px_4px_0px_#000] relative group outline outline-[4px] outline-[#FF007F] -outline-offset-[1px] cursor-none"
                >
                  
                  {/* Level Tag Overlay */}
                  <div className="absolute top-2 right-2 bg-white text-black font-accent text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 border-2 border-black rounded shadow-[2.5px_2.5px_0px_#000] rotate-[3deg] z-25 flex items-center gap-1.5">
                    ⏳ LVL. 99
                  </div>

                  <div className="w-full h-auto aspect-square rounded-lg border-[3px] border-black overflow-hidden bg-white select-none">
                    <img 
                      src="/harshit_popart_avatar.jpg" 
                      alt="Harshit Popart Portrait" 
                      className="w-full h-full object-cover filter contrast-[1.08]"
                    />
                  </div>
                </motion.div>

                {/* Banner bottom tag */}
                <div className="bg-white border-[4px] border-black p-4 mt-6 rounded-xl shadow-[5px_5px_0px_#000] relative">
                  {/* Boom burst badge */}
                  <div className="absolute -top-6 -right-4 bg-[#FF007F] text-white font-display text-sm font-black uppercase tracking-wider px-3.5 py-1 border-[3px] border-black rounded-lg shadow-[2.5px_2.5px_0px_#000] rotate-[8deg] z-20 animate-bounce">
                    BOOM!
                  </div>

                  <h4 className="font-display text-2xl text-black tracking-wide leading-none uppercase">
                    HARSHIT MISHRA:
                  </h4>
                  <span className="font-display text-3xl text-[#FF007F] tracking-widest block leading-none mt-1">
                    COSMIC BUILDER
                  </span>
                </div>

              </div>

              {/* Telemetries Right Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                
                {/* Top Speech Bubbles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Yellow Bubble */}
                  <motion.div 
                    whileHover={{ scale: 1.03, rotate: -1 }}
                    className="bg-[#FFE600] text-black border-[3.5px] border-black p-4 rounded-xl shadow-[4px_4px_0px_#000] font-body text-xs font-black leading-relaxed relative rotate-[-0.5deg]"
                  >
                    <div className="absolute -top-3 left-4 bg-black text-[#FFE600] font-accent text-[7.5px] font-bold uppercase tracking-wider px-1.5 py-0.2 border border-black rounded">
                      Made by...
                    </div>
                    <span className="text-[#FF007F] font-display text-lg tracking-wide block uppercase leading-none mb-1">CRAFTING</span>
                    INTERSTELLAR VISIONS FOR SYSTEM-WIDE DIGITAL INNOVATION.
                  </motion.div>

                  {/* Pink Bubble */}
                  <motion.div 
                    whileHover={{ scale: 1.03, rotate: 1 }}
                    className="bg-[#FF007F] text-white border-[3.5px] border-black p-4 rounded-xl shadow-[4px_4px_0px_#000] font-body text-xs font-black leading-relaxed relative rotate-[0.5deg]"
                  >
                    <div className="absolute -top-3 left-4 bg-black text-[#FF007F] font-accent text-[7.5px] font-bold uppercase tracking-wider px-1.5 py-0.2 border border-black rounded">
                      Final Form...
                    </div>
                    <span className="text-[#FFE600] font-display text-lg tracking-wide block uppercase leading-none mb-1">TECH VISIONARY</span>
                    EXPLORING THE COGNITIVE SPACE BETWEEN INTERFACE DESIGN &amp; NEURAL MACHINE LOGIC.
                  </motion.div>
                </div>

                {/* 3D Hologram viewport panel (wormhole visualization in center) */}
                <div className="bg-gradient-to-b from-[#132a4e] to-[#0d1c35] border-[3.5px] border-black rounded-2xl p-5 shadow-[4px_4px_0px_#000] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 min-h-[190px]">
                  
                  {/* Orbit hologram background system */}
                  <div className="w-36 h-36 border border-[#00E5FF]/20 rounded-full flex items-center justify-center relative shrink-0">
                    <div className="w-28 h-28 border border-[#00E5FF]/30 rounded-full animate-spin flex items-center justify-center" style={{ animationDuration: "14s" }}>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] absolute top-0" />
                    </div>
                    <div className="w-20 h-20 border border-[#FF007F]/30 rounded-full animate-spin flex items-center justify-center absolute" style={{ animationDuration: "8s", animationDirection: "reverse" }}>
                      <div className="w-2 h-2 rounded-full bg-[#FF007F] absolute bottom-0" />
                    </div>
                    <div className="w-12 h-12 rounded-full bg-[#FFE600]/20 border border-[#FFE600]/40 flex items-center justify-center absolute">
                      <Cpu size={16} className="text-[#FFE600] animate-pulse" />
                    </div>
                  </div>

                  {/* Details stats sheet */}
                  <div className="flex-1 space-y-3.5">
                    <div className="bg-black/40 border border-black rounded-lg p-3 font-mono text-[9px] text-[#00E5FF] space-y-1">
                      <div className="flex justify-between">
                        <span className="text-zinc-500 font-extrabold uppercase">Telemetry node</span>
                        <span className="text-white">QUANTUM TELEPORTER</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500 font-extrabold uppercase">Apparatus state</span>
                        <span className="text-white">ACTIVE / ABUNDANCE</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500 font-extrabold uppercase">Active links</span>
                        <span className="text-[#39ff14]">LOGIC GATES // ONLINE</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="font-accent text-[8.5px] font-black px-2 py-0.5 border border-black bg-[#00E5FF] text-black rounded uppercase shadow-[1.5px_1.5px_0px_#000]">
                        #WORMHOLE_LINK
                      </span>
                      <span className="font-accent text-[8.5px] font-black px-2 py-0.5 border border-black bg-[#FF007F] text-white rounded uppercase shadow-[1.5px_1.5px_0px_#000]">
                        #EDGE_NODE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom interactive tech widgets list */}
                <div className="grid grid-cols-3 gap-3">
                  <motion.div 
                    whileHover={{ y: -4, scale: 1.03 }}
                    className="bg-black/35 border-2 border-black rounded-lg p-2.5 flex items-center gap-2 shadow-[2px_2px_0px_#000] cursor-none"
                  >
                    <Satellite size={14} className="text-[#00E5FF]" />
                    <div className="min-w-0">
                      <span className="font-accent text-[7.5px] text-zinc-500 block leading-none font-bold">ORBIT</span>
                      <span className="font-display text-xs text-white uppercase truncate block">EST. SAT_LINK</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -4, scale: 1.03 }}
                    className="bg-black/35 border-2 border-black rounded-lg p-2.5 flex items-center gap-2 shadow-[2px_2px_0px_#000] cursor-none"
                  >
                    <Radio size={14} className="text-[#FF007F]" />
                    <div className="min-w-0">
                      <span className="font-accent text-[7.5px] text-zinc-500 block leading-none font-bold">RADAR</span>
                      <span className="font-display text-xs text-white uppercase truncate block">17 YR SYSTEM</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -4, scale: 1.03 }}
                    className="bg-black/35 border-2 border-black rounded-lg p-2.5 flex items-center gap-2 shadow-[2px_2px_0px_#000] cursor-none"
                  >
                    <Compass size={14} className="text-[#FFE600]" />
                    <div className="min-w-0">
                      <span className="font-accent text-[7.5px] text-zinc-500 block leading-none font-bold">ACCURACY</span>
                      <span className="font-display text-xs text-white uppercase truncate block">TARGET VECTOR</span>
                    </div>
                  </motion.div>
                </div>

              </div>

            </div>
          </TiltCard>
        </div>

      </div>
    </section>
  );
}
