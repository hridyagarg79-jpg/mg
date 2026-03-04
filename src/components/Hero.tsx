"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { DraggableSticker } from "./toys/DraggableSticker";
import { ScratchCard } from "./toys/ScratchCard";
import { SpotifyCard } from "./toys/SpotifyCard";
import { WeatherCard } from "./toys/WeatherCard";

// ─── Ethereal Aurora + Pattern Background ───
function EnhancedBackground({ mousePos }: { mousePos: { x: number; y: number } }) {
    const springConfig = { damping: 30, stiffness: 50, mass: 2 };
    const smoothX = useSpring(mousePos.x, springConfig);
    const smoothY = useSpring(mousePos.y, springConfig);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            {/* SVG Dot Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                    backgroundImage: `radial-gradient(#1c1c1c 1px, transparent 1px)`,
                    backgroundSize: `40px 40px`
                }}
            />
            {/* Subtle Floating Plus Signs */}
            <div className="absolute inset-0 opacity-10">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-xl font-light text-black"
                        style={{
                            top: `${15 + i * 15}%`,
                            left: `${10 + (i % 3) * 35}%`,
                        }}
                    >
                        +
                    </div>
                ))}
            </div>

            {/* Base gradient layers (Vibrant Aurora for Dark Mode) */}
            <motion.div
                className="absolute top-[10%] left-[10%] w-[60vw] h-[60vw] rounded-full blur-[100px] opacity-[0.15] mix-blend-screen"
                style={{
                    background: "radial-gradient(circle, #f9a8d4 0%, transparent 70%)",
                    x: useTransform(smoothX, (v) => v * 0.1),
                    y: useTransform(smoothY, (v) => v * 0.1),
                }}
            />
            <motion.div
                className="absolute top-[20%] right-[10%] w-[50vw] h-[50vw] rounded-full blur-[100px] opacity-[0.15] mix-blend-screen"
                style={{
                    background: "radial-gradient(circle, #93c5fd 0%, transparent 70%)",
                    x: useTransform(smoothX, (v) => v * -0.1),
                    y: useTransform(smoothY, (v) => v * 0.1),
                }}
            />
            <motion.div
                className="absolute bottom-[0%] left-[30%] w-[70vw] h-[70vw] rounded-full blur-[120px] opacity-[0.1] mix-blend-screen"
                style={{
                    background: "radial-gradient(circle, #fde68a 0%, transparent 70%)",
                    x: useTransform(smoothX, (v) => v * 0.05),
                    y: useTransform(smoothY, (v) => v * -0.1),
                }}
            />
        </div>
    );
}

// ─── Interactive Typography ───
function PlayfulText({ text, className }: { text: string; className?: string }) {
    const PASTEL_COLORS = ["#f9a8d4", "#93c5fd", "#86efac", "#fde68a", "#c4b5fd"];
    return (
        <h1 className={`flex flex-wrap ${className}`}>
            {text.split(" ").map((word, wordIndex) => (
                <span key={wordIndex} className="flex overflow-visible mr-[0.3em] last:mr-0 drop-shadow-sm">
                    {word.split("").map((char, charIndex) => (
                        <motion.span
                            key={charIndex}
                            className="inline-block origin-bottom transition-colors duration-300 cursor-none"
                            whileHover={{
                                y: -8,
                                scale: 1.1,
                                rotate: Math.random() * 10 - 5,
                                color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
                                transition: { type: "spring", stiffness: 400, damping: 10 }
                            }}
                        >
                            {char}
                        </motion.span>
                    ))}
                </span>
            ))}
        </h1>
    );
}

// ─── Bento Box Cards ───

// 1. Clock Card
function ClockCard() {
    const [time, setTime] = useState<Date | null>(null);
    useEffect(() => {
        setTime(new Date());
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (!time) return null;

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 flex flex-col justify-center items-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
        >
            <p className="text-xs font-bold tracking-widest text-[#fcfcfc]/50 uppercase mb-4">Local Time</p>
            <div className="text-4xl lg:text-5xl font-bold text-[#fcfcfc] tracking-tighter tabular-nums text-center">
                {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                <span className="text-pastel-blue animate-pulse">:</span>
                {time.getSeconds().toString().padStart(2, '0')}
            </div>
            <p className="text-sm font-medium text-pastel-blue mt-2 tracking-widest uppercase text-[10px]">Vibe Standard Time</p>
        </motion.div>
    );
}

// 2. Spinning Flower Card
function FlowerCard() {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 row-span-1 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-pastel-pink/10 backdrop-blur-2xl border border-white/10 overflow-hidden relative flex justify-center items-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(249,168,212,0.2)] group"
        >
            <p className="absolute top-8 left-8 text-[10px] font-bold tracking-widest text-[#fcfcfc]/50 uppercase z-10 transition-transform group-hover:translate-x-2">Interactive</p>
            <motion.div
                className="relative w-32 h-32 flex justify-center items-center"
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 100, damping: 10 }}
            >
                {/* Vibrant Pastel Petals */}
                {[0, 45, 90, 135].map((deg, i) => (
                    <div
                        key={i}
                        className="absolute w-full h-8 rounded-full mix-blend-screen opacity-80"
                        style={{
                            background: `linear-gradient(90deg, ${['#f9a8d4', '#86efac', '#93c5fd', '#fde68a'][i]}, transparent)`,
                            transform: `rotate(${deg}deg)`,
                        }}
                    />
                ))}
                {/* Center dot */}
                <div className="absolute w-8 h-8 bg-[#0a0a0a] rounded-full z-10 shadow-lg border border-white/10" />
            </motion.div>
        </motion.div>
    );
}

// 3. Status/Available Card
function InfoCard() {
    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="col-span-1 lg:col-span-2 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 lg:p-10 flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
        >
            <div className="flex items-center gap-3 bg-[#fcfcfc] w-fit px-4 py-2 rounded-full border border-white/20">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pastel-green opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pastel-green" />
                </span>
                <span className="text-xs font-bold text-[#0a0a0a] uppercase tracking-widest">Available</span>
            </div>

            <div className="mt-8 flex justify-between items-end">
                <div>
                    <h3 className="text-2xl font-bold text-[#fcfcfc] mb-1">Currently taking on</h3>
                    <p className="text-[#fcfcfc]/60 font-medium">Freelance projects & exciting collaborations.</p>
                </div>
                <a href="#contact" className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-[#fcfcfc] hover:bg-[#fcfcfc] hover:text-[#0a0a0a] transition-colors hover:scale-110 active:scale-95 cursor-none shadow-sm">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
            </div>
        </motion.div>
    );
}

// 4. Scratch-to-Reveal Card Wrapper
function SecretCard() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="h-full"
        >
            <ScratchCard />
        </motion.div>
    );
}

export default function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20"
        >
            <EnhancedBackground mousePos={mousePos} />

            {/* Draggable Interactive Toys - Changed to vibrant pastels for dark mode */}
            <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
                <DraggableSticker icon="M" color="#f9a8d4" label="vibe" initialX="10vw" initialY="15vh" rotation={-15} />
                <DraggableSticker icon="U" color="#93c5fd" label="magic" initialX="85vw" initialY="20vh" rotation={25} />
                <DraggableSticker icon="S" color="#86efac" label="code" initialX="15vw" initialY="70vh" rotation={10} />
                <DraggableSticker icon="K" color="#fde68a" label="art" initialX="50vw" initialY="10vh" rotation={5} />
                <DraggableSticker icon="A" color="#fdba74" label="design" initialX="80vw" initialY="65vh" rotation={-20} />
                <DraggableSticker icon="N" color="#c4b5fd" label="create" initialX="40vw" initialY="75vh" rotation={15} />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10">
                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 auto-rows-auto md:auto-rows-[1fr]">

                    {/* Main Title Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-3 row-span-2 rounded-[3rem] bg-white/5 backdrop-blur-md border border-white/10 p-10 lg:p-14 flex flex-col justify-end shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all overflow-hidden relative"
                    >
                        <div>
                            <PlayfulText text="CREATIVE" className="text-[12vw] md:text-[8vw] lg:text-[7vw] font-bold leading-[0.8] tracking-tighter" />
                            <PlayfulText text="DEVELOPER" className="text-[12vw] md:text-[8vw] lg:text-[7vw] font-medium leading-[0.9] italic font-[family-name:var(--font-display)] text-[#fcfcfc]/40" />
                        </div>

                        <p className="text-lg md:text-xl text-[#fcfcfc]/70 font-medium tracking-tight mt-8 max-w-lg">
                            Making the web feel a little more human.
                            Playful interactions, smooth motion, and clean code.
                        </p>
                    </motion.div>

                    {/* Clock Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="h-full"
                    >
                        <ClockCard />
                    </motion.div>

                    {/* Spinning Flower Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="h-full"
                    >
                        <FlowerCard />
                    </motion.div>

                    {/* Info / Available Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="lg:col-span-2 xl:col-span-2 h-full order-last lg:order-none"
                    >
                        <InfoCard />
                    </motion.div>

                    {/* Spotify Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="h-full"
                    >
                        <SpotifyCard />
                    </motion.div>

                    {/* Weather Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className="h-full"
                    >
                        <WeatherCard />
                    </motion.div>

                    {/* Scratch-to-Reveal Card */}
                    <SecretCard />

                </div>
            </div>
        </section>
    );
}
