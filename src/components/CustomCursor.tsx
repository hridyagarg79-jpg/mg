"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [cursorText, setCursorText] = useState("");
    const [isClicking, setIsClicking] = useState(false);
    const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);
    const springX = useSpring(mouseX, { damping: 28, stiffness: 300 });
    const springY = useSpring(mouseY, { damping: 28, stiffness: 300 });

    // Spotlight glow (follows with less damping)
    const glowX = useSpring(mouseX, { damping: 40, stiffness: 150 });
    const glowY = useSpring(mouseY, { damping: 40, stiffness: 150 });

    const trailIdRef = useRef(0);

    const handleMouse = useCallback(
        (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Add trail dot
            trailIdRef.current += 1;
            setTrail((prev) => {
                const next = [...prev, { x: e.clientX, y: e.clientY, id: trailIdRef.current }];
                return next.slice(-8); // Keep last 8 dots
            });
        },
        [mouseX, mouseY]
    );

    useEffect(() => {
        window.addEventListener("mousemove", handleMouse);
        window.addEventListener("mousedown", () => setIsClicking(true));
        window.addEventListener("mouseup", () => setIsClicking(false));

        const attachListeners = () => {
            const interactives = document.querySelectorAll("a, button, [data-cursor-text]");
            interactives.forEach((el) => {
                el.addEventListener("mouseenter", (e) => {
                    setIsHovering(true);
                    const target = e.target as HTMLElement;
                    const text = target.getAttribute("data-cursor-text");
                    if (text) setCursorText(text);
                });
                el.addEventListener("mouseleave", () => {
                    setIsHovering(false);
                    setCursorText("");
                });
            });
        };

        attachListeners();

        const observer = new MutationObserver(attachListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("mousemove", handleMouse);
            observer.disconnect();
        };
    }, [handleMouse]);

    // Clean trail periodically
    useEffect(() => {
        const interval = setInterval(() => {
            setTrail((prev) => prev.slice(-4));
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Trail dots */}
            {trail.map((dot, i) => (
                <motion.div
                    key={dot.id}
                    className="fixed top-0 left-0 pointer-events-none z-[9998]"
                    initial={{ x: dot.x, y: dot.y, scale: 1, opacity: 0.4 }}
                    animate={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{ translateX: "-50%", translateY: "-50%" }}
                >
                    <div
                        className="w-1.5 h-1.5 rounded-full bg-accent"
                        style={{ opacity: (i + 1) / trail.length }}
                    />
                </motion.div>
            ))}

            {/* Main cursor */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            >
                <motion.div
                    className="rounded-full bg-white flex items-center justify-center"
                    animate={{
                        width: isClicking ? 8 : isHovering ? 72 : 14,
                        height: isClicking ? 8 : isHovering ? 72 : 14,
                    }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                >
                    {cursorText && (
                        <span className="text-black text-[10px] font-bold uppercase tracking-wider">
                            {cursorText}
                        </span>
                    )}
                </motion.div>
            </motion.div>
        </>
    );
}
