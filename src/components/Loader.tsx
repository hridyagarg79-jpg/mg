"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Text Scramble Effect ───
function useTextScramble(finalText: string, isActive: boolean, speed = 30) {
    const [display, setDisplay] = useState("");
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

    useEffect(() => {
        if (!isActive) return;
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplay(
                finalText
                    .split("")
                    .map((char, i) => {
                        if (i < iteration) return finalText[i];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("")
            );
            iteration += 1 / 2;
            if (iteration >= finalText.length) {
                clearInterval(interval);
                setDisplay(finalText);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [isActive, finalText, speed]);

    return display;
}

export default function Loader({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<"loading" | "revealing" | "done">("loading");
    const scrambledText = useTextScramble("HRIDYA SARO", progress > 20, 40);
    const subtitleText = useTextScramble("Creative Developer", progress > 50, 50);
    const orbRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let current = 0;
        const interval = setInterval(() => {
            const increment = current < 70 ? Math.random() * 3 + 1 : Math.random() * 6 + 2;
            current = Math.min(current + increment, 100);
            setProgress(Math.floor(current));
            if (current >= 100) {
                clearInterval(interval);
                setTimeout(() => setPhase("revealing"), 300);
                setTimeout(() => {
                    setPhase("done");
                    onComplete();
                }, 1400);
            }
        }, 50);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {phase !== "done" && (
                <>
                    {/* Left curtain */}
                    <motion.div
                        className="fixed top-0 left-0 w-1/2 h-full z-[110] bg-[#fdfbf7]"
                        initial={{ x: 0 }}
                        animate={phase === "revealing" ? { x: "-100%" } : { x: 0 }}
                        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    />
                    {/* Right curtain */}
                    <motion.div
                        className="fixed top-0 right-0 w-1/2 h-full z-[110] bg-[#fdfbf7]"
                        initial={{ x: 0 }}
                        animate={phase === "revealing" ? { x: "100%" } : { x: 0 }}
                        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    />

                    {/* Center content */}
                    <motion.div
                        className="fixed inset-0 z-[120] flex flex-col items-center justify-center pointer-events-none"
                        animate={phase === "revealing" ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Pulsing orb */}
                        <div
                            ref={orbRef}
                            className="absolute w-[300px] h-[300px] rounded-full blur-[120px] animate-pulse"
                            style={{
                                background: `radial-gradient(circle, rgba(192, 132, 252, ${0.1 + progress * 0.003}) 0%, transparent 70%)`,
                            }}
                        />

                        {/* Scrambled name */}
                        <motion.p
                            className="text-xs md:text-sm uppercase tracking-[0.5em] text-muted mb-8 font-mono"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            {scrambledText}
                        </motion.p>

                        {/* Progress number */}
                        <motion.div
                            className="relative text-[#1c1c1c]"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: [0, 0.71, 0.2, 1.01] }}
                        >
                            <span className="text-[8rem] md:text-[12rem] font-bold leading-none tabular-nums tracking-tighter">
                                {progress}
                            </span>
                            <span className="absolute -right-8 top-4 text-accent text-3xl font-light">%</span>
                        </motion.div>

                        {/* Subtitle scramble */}
                        <motion.p
                            className="text-xs uppercase tracking-[0.4em] text-muted/50 mt-4 font-mono"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: progress > 50 ? 0.6 : 0 }}
                        >
                            {subtitleText}
                        </motion.p>

                        {/* Progress bar */}
                        <div className="w-32 md:w-48 h-[1px] bg-black/10 mt-8 overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-pastel-pink to-pastel-blue"
                                style={{ width: `${progress}%` }}
                                transition={{ ease: "linear" }}
                            />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
