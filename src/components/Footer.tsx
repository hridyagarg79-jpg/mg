"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Footer() {
    const sectionRef = useRef<HTMLElement>(null);
    const [confettiParticles, setConfettiParticles] = useState<
        { id: number; x: number; y: number; color: string; rotation: number; scale: number }[]
    >([]);
    const [emailCopied, setEmailCopied] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "start 30%"],
    });

    const bgOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const textScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

    const burstConfetti = useCallback((e: React.MouseEvent) => {
        const colors = ["#c084fc", "#f9a8d4", "#93c5fd", "#86efac", "#fde68a", "#fdba74"];
        const newParticles = Array.from({ length: 30 }, (_, i) => ({
            id: Date.now() + i,
            x: e.clientX,
            y: e.clientY,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 720 - 360,
            scale: Math.random() * 1.5 + 0.5,
        }));
        setConfettiParticles((prev) => [...prev, ...newParticles]);
        setTimeout(() => {
            setConfettiParticles((prev) =>
                prev.filter((p) => !newParticles.find((np) => np.id === p.id))
            );
        }, 2000);
    }, []);

    const copyEmail = useCallback(() => {
        navigator.clipboard.writeText("hello@hridyasaro.com");
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
    }, []);

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
        >
            {/* Gradient overlay */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    opacity: bgOpacity,
                    background:
                        "radial-gradient(ellipse at 50% 80%, rgba(192, 132, 252, 0.12) 0%, rgba(249, 168, 212, 0.06) 40%, transparent 70%)",
                }}
            />

            {/* Floating background shapes */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full opacity-[0.03]"
                        style={{
                            width: 100 + i * 80,
                            height: 100 + i * 80,
                            background: `radial-gradient(circle, ${i % 2 === 0 ? '#f9a8d4' : '#93c5fd'}, transparent)`,
                            left: `${20 + i * 15}%`,
                            top: `${30 + i * 10}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            x: [0, 10, 0],
                        }}
                        transition={{
                            duration: 6 + i,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.5,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 text-center max-w-5xl mx-auto">
                {/* Section label */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-xs text-[#fcfcfc]/60 uppercase tracking-[0.3em] mb-8"
                >
                    / Get in Touch
                </motion.p>

                {/* Large CTA text */}
                <motion.h2
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    style={{ scale: textScale }}
                    className="text-5xl md:text-7xl lg:text-[8rem] font-bold leading-[0.95] tracking-tight mb-12 text-[#fcfcfc]"
                >
                    Let&apos;s build
                    <br />
                    <span className="italic font-[family-name:var(--font-display)] text-pastel-pink">
                        something fun.
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-[#fcfcfc]/70 max-w-lg mx-auto mb-12 leading-relaxed"
                >
                    Have a project in mind? Let&apos;s create something extraordinary together.
                    I&apos;m always excited to work on fresh ideas.
                </motion.p>

                {/* Email with confetti */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="mb-8"
                >
                    <button
                        onClick={(e) => {
                            burstConfetti(e);
                            copyEmail();
                        }}
                        className="inline-flex items-center gap-4 text-lg md:text-2xl text-[#fcfcfc] hover:text-pastel-purple transition-colors duration-300 group"
                        onMouseEnter={burstConfetti}
                        data-cursor-text="📧"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pastel-purple opacity-75" />
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-pastel-purple" />
                        </span>
                        <span className="group-hover:underline underline-offset-8 decoration-pastel-purple/50">
                            {emailCopied ? "Copied! ✓" : "hello@hridyasaro.com"}
                        </span>
                    </button>
                </motion.div>

                {/* Action buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <a
                        href="mailto:hello@hridyasaro.com"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-pastel-purple text-[#0a0a0a] font-bold shadow-[0_0_20px_rgba(192,132,252,0.4)] hover:shadow-[0_0_30px_rgba(192,132,252,0.6)] transition-all duration-300"
                        data-cursor-text="Go"
                    >
                        <span>→</span> Start a Project
                    </a>
                    <a
                        href="#"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 bg-white/5 shadow-sm backdrop-blur-md font-semibold text-[#fcfcfc] hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                        data-cursor-text="📄"
                    >
                        Download Resume
                    </a>
                </motion.div>
            </div>

            {/* Confetti particles */}
            {confettiParticles.map((p) => (
                <motion.div
                    key={p.id}
                    className="fixed pointer-events-none z-[100]"
                    initial={{
                        x: p.x,
                        y: p.y,
                        scale: p.scale,
                        opacity: 1,
                        rotate: 0,
                    }}
                    animate={{
                        x: p.x + (Math.random() - 0.5) * 400,
                        y: p.y + (Math.random() - 0.5) * 400 - 150,
                        scale: 0,
                        opacity: 0,
                        rotate: p.rotation,
                    }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    <div
                        className="w-2 h-2 rounded-sm"
                        style={{ background: p.color }}
                    />
                </motion.div>
            ))}

            {/* Footer bar */}
            <div className="absolute bottom-0 left-0 right-0 py-6 px-6 md:px-10 flex flex-col md:flex-row items-center justify-between text-xs text-[#fcfcfc]/50 border-t border-white/10">
                <p>© 2025 Hridya Saro. All rights reserved.</p>
                <div className="flex items-center gap-6 mt-3 md:mt-0">
                    {["Twitter", "GitHub", "LinkedIn", "Dribbble"].map((link) => (
                        <a
                            key={link}
                            href="#"
                            className="hover:text-pastel-purple transition-colors duration-300 relative group text-[#fcfcfc]"
                            data-cursor-text={link[0]}
                        >
                            {link}
                            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-pastel-purple group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
