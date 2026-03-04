"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// ─── 1. Photo/Avatar Card ───
function PhotoCard() {
    return (
        <motion.div
            whileHover={{ scale: 1.02, rotate: -1 }}
            className="col-span-1 md:col-span-2 row-span-2 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 flex flex-col justify-end min-h-[400px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(249,168,212,0.2)] relative overflow-hidden group"
        >
            {/* Minimalist pastel gradient mesh placeholder */}
            <div className="absolute inset-0 opacity-10 group-hover:opacity-30 transition-opacity duration-500" style={{
                background: "radial-gradient(circle at 50% 50%, #f9a8d4 0%, transparent 60%), radial-gradient(circle at 80% 20%, #93c5fd 0%, transparent 50%)",
                mixBlendMode: "screen"
            }} />

            <div className="relative z-10 w-full backdrop-blur-md bg-white/10 p-6 rounded-3xl border border-white/10">
                <span className="inline-block px-3 py-1 rounded-full bg-pastel-pink text-[#0a0a0a] text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
                    The Designer
                </span>
                <h3 className="text-3xl font-bold text-[#fcfcfc] mb-2 leading-tight">
                    Hi, I&apos;m Hridya.
                </h3>
                <p className="text-[#fcfcfc]/70 font-medium">
                    I blend clear strategy with thoughtful design to craft experiences that solve real problems.
                </p>
            </div>
        </motion.div>
    );
}

// ─── 2. Setup/Vibes Card ───
function VibesCard() {
    const favorites = [
        { label: "Currently Reading", value: "The Creative Act", icon: "B" },
        { label: "On Repeat", value: "Tame Impala", icon: "M" },
        { label: "Current Fixation", value: "WebGL Shaders", icon: "W" },
    ];
    const PASTELS = ["bg-pastel-pink", "bg-pastel-blue", "bg-pastel-yellow", "bg-pastel-green", "bg-pastel-purple", "bg-pastel-orange"];

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(147,197,253,0.2)] flex flex-col justify-center"
        >
            <h4 className="text-lg font-bold text-[#fcfcfc] mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pastel-blue" /> Current Output
            </h4>
            <div className="space-y-4">
                {favorites.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                        <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold shadow-sm border border-white/10 text-[#fcfcfc] group-hover:${PASTELS[i % PASTELS.length]} group-hover:text-[#0a0a0a] transition-colors`}>
                            {item.icon}
                        </div>
                        <div>
                            <p className="text-xs font-bold text-[#fcfcfc]/50 uppercase tracking-widest">{item.label}</p>
                            <p className="font-semibold text-[#fcfcfc]">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}

// ─── 3. Skills Marquee Card ───
function SkillsCard() {
    const SKILLS = [
        { label: "Product Design" },
        { label: "UX UI Design" },
        { label: "Web Dev" },
        { label: "Design Systems" },
        { label: "User Testing" },
        { label: "Branding" },
    ];
    const PASTELS = [
        "group-hover:bg-pastel-pink",
        "group-hover:bg-pastel-blue",
        "group-hover:bg-pastel-green",
        "group-hover:bg-pastel-yellow",
        "group-hover:bg-pastel-purple",
        "group-hover:bg-pastel-orange"
    ];

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(134,239,172,0.2)] flex flex-col justify-center overflow-hidden relative"
        >
            <h4 className="text-lg font-bold text-[#fcfcfc] mb-6 flex items-center gap-2 relative z-10">
                <span className="w-2 h-2 rounded-full bg-pastel-green" /> Core Toolkit
            </h4>

            {/* CSS Marquee with Pastels */}
            <div className="flex w-[200%] animate-[slide_20s_linear_infinite] hover:[animation-play-state:paused] gap-4">
                {[...SKILLS, ...SKILLS].map((skill, i) => (
                    <div
                        key={i}
                        className={`flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 shadow-sm group ${PASTELS[i % PASTELS.length]} transition-colors`}
                    >
                        <span className="font-bold text-sm tracking-wide text-[#fcfcfc] group-hover:text-[#0a0a0a] transition-colors">
                            {skill.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* Fade edges */}
            <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        </motion.div>
    );
}

// ─── 4. The Process Card ───
function ProcessCard() {
    const steps = [
        { phase: "01", title: "Discover", desc: "Research & Strategy" },
        { phase: "02", title: "Design", desc: "Wireframes & UI" },
        { phase: "03", title: "Develop", desc: "Code & Motion" },
        { phase: "04", title: "Deliver", desc: "Launch & QA" },
    ];
    const PASTELS = [
        "group-hover:text-pastel-pink group-hover:bg-pastel-pink/10 group-hover:border-pastel-pink/30",
        "group-hover:text-pastel-blue group-hover:bg-pastel-blue/10 group-hover:border-pastel-blue/30",
        "group-hover:text-pastel-green group-hover:bg-pastel-green/10 group-hover:border-pastel-green/30",
        "group-hover:text-pastel-yellow group-hover:bg-pastel-yellow/10 group-hover:border-pastel-yellow/30"
    ];

    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="col-span-1 md:col-span-4 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(253,230,138,0.2)]"
        >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="lg:w-1/4">
                    <h4 className="text-2xl font-bold text-[#fcfcfc] mb-2 leading-tight">
                        How I turn <span className="text-[#fcfcfc]/60 italic font-[family-name:var(--font-display)]">ideas</span><br />into reality.
                    </h4>
                </div>

                <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-4 gap-4">
                    {steps.map((step, i) => (
                        <div key={i} className={`bg-white/5 p-5 rounded-3xl border border-white/10 shadow-sm flex flex-col justify-between aspect-square group transition-all duration-500 ${PASTELS[i % PASTELS.length]}`}>
                            <span className="text-3xl font-bold text-white/20 font-[family-name:var(--font-display)] transition-colors duration-500">
                                {step.phase}
                            </span>
                            <div>
                                <h5 className="font-bold text-[#fcfcfc] transition-colors duration-500">{step.title}</h5>
                                <p className="text-xs text-[#fcfcfc]/60 font-medium mt-1 uppercase tracking-wider transition-colors duration-500">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative py-32 md:py-48 px-6 md:px-10 overflow-hidden"
        >
            {/* Background elements */}
            <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: `radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)`, backgroundSize: `24px 24px` }} />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs font-bold text-pastel-pink uppercase tracking-[0.3em] mb-4 border border-pastel-pink/30 bg-pastel-pink/10 px-4 py-2 rounded-full"
                    >
                        Behind the Code
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold text-[#fcfcfc] tracking-tight"
                    >
                        More than just a <span className="text-pastel-pink italic font-[family-name:var(--font-display)] drop-shadow-[0_0_15px_rgba(249,168,212,0.4)]">developer.</span>
                    </motion.h2>
                </div>

                {/* About Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(200px,auto)]">
                    <PhotoCard />
                    <VibesCard />
                    <SkillsCard />
                    <ProcessCard />
                </div>
            </div>

            {/* Add the Slide animation globally for the marquee */}
            <style jsx global>{`
                @keyframes slide {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </section>
    );
}
