"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export function DraggableSticker({
    icon,
    initialX,
    initialY,
    rotation = 0,
    color,
    label
}: {
    icon: string;
    initialX: string | number;
    initialY: string | number;
    rotation?: number;
    color: string;
    label: string;
}) {
    const constraintsRef = useRef(null);

    return (
        <motion.div
            className="absolute z-40 cursor-grab active:cursor-grabbing pointer-events-auto flex flex-col items-center gap-1 group"
            style={{
                left: initialX,
                top: initialY,
            }}
            initial={{ scale: 0, rotate: rotation - 45 }}
            animate={{ scale: 1, rotate: rotation }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: Math.random() * 0.5 + 0.5
            }}
            drag
            dragConstraints={{ left: -300, right: 300, top: -300, bottom: 300 }}
            dragElastic={0.2}
            whileDrag={{ scale: 1.2, rotate: 0 }}
            whileHover={{ scale: 1.1 }}
        >
            <motion.div
                animate={{
                    y: [0, -10, 0],
                    x: [0, 5, -5, 0],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 3 + Math.random() * 2,
                    ease: "easeInOut",
                    delay: Math.random() * 2
                }}
                className="flex flex-col items-center gap-1"
            >
                <div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md border border-white/10 text-[#fcfcfc] font-bold"
                    style={{ backgroundColor: color }}
                >
                    {icon}
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity text-[#fcfcfc]/80">{label}</span>
            </motion.div>
        </motion.div>
    );
}
