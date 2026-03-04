"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
    { label: "home", href: "#hero" },
    { label: "about", href: "#about" },
    { label: "projects", href: "#projects" },
];

function MagneticLink({ children, href }: { children: React.ReactNode; href: string }) {
    const ref = useRef<HTMLAnchorElement>(null);
    const handleMouse = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
        el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const reset = () => { if (ref.current) ref.current.style.transform = "translate(0, 0)"; };

    return (
        <a ref={ref} href={href} onMouseMove={handleMouse} onMouseLeave={reset} data-cursor-text=""
            className="px-5 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md text-[#fcfcfc] text-sm font-medium transition-all hover:bg-white/10 hover:border-pastel-pink/30 hover:text-pastel-pink">
            {children}
        </a>
    );
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-500 ${scrolled ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10" : ""
                }`}
        >
            <a href="#hero" className="text-lg font-bold italic font-[family-name:var(--font-display)] tracking-tight text-[#fcfcfc]" data-cursor-text="Home">
                hridya.
            </a>
            <div className="hidden md:flex items-center gap-2">
                {NAV_ITEMS.map((item) => (
                    <MagneticLink key={item.label} href={item.href}>{item.label}</MagneticLink>
                ))}
            </div>
            <a href="#contact"
                className="px-5 py-2 rounded-full bg-pastel-pink text-[#0a0a0a] text-sm font-bold flex items-center gap-2 hover:bg-pastel-pink/80 transition-colors shadow-[0_0_15px_rgba(249,168,212,0.3)]"
                data-cursor-text="Let's go">
                Get in touch
                <span className="inline-block w-2 h-2 rounded-full bg-[#0a0a0a]" />
            </a>
        </motion.nav>
    );
}
