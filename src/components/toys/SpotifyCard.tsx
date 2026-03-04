"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function SpotifyCard() {
    // Dancing bars animation states
    const [bars, setBars] = useState([1, 2, 3, 4, 5]);

    useEffect(() => {
        const interval = setInterval(() => {
            setBars(bars.map(() => Math.random() * 100));
        }, 400);
        return () => clearInterval(interval);
    }, [bars]);

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-md border border-white/10 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col justify-between overflow-hidden relative min-h-[220px]"
        >
            {/* Soft monochrome background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[40px] pointer-events-none" />

            {/* Header: Spotify Icon & Text */}
            <div className="flex justify-between items-start z-10 relative">
                <div className="flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#fcfcfc]">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.24 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#fcfcfc] opacity-80">Listening</span>
                </div>

                {/* Dancing Bars */}
                <div className="flex items-end gap-[2px] h-4">
                    {bars.map((height, i) => (
                        <motion.div
                            key={i}
                            animate={{ height: `${20 + height * 0.8}%` }}
                            transition={{ ease: "easeInOut", duration: 0.4 }}
                            className="w-[3px] bg-[#fcfcfc] rounded-t-sm"
                        />
                    ))}
                </div>
            </div>

            {/* Content: Spinning Vinyl & Track Info */}
            <div className="flex items-center gap-4 mt-6 z-10 relative">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="relative w-16 h-16 rounded-full bg-[#1c1c1c] shadow-lg flex-shrink-0 flex items-center justify-center border-4 border-[#2a2a2a]"
                >
                    {/* Vinyl grooves */}
                    <div className="absolute inset-1 rounded-full border border-white/10" />
                    <div className="absolute inset-2 rounded-full border border-white/10" />
                    {/* Vinyl center */}
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] border border-white/10">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#fcfcfc] shadow-sm" />
                    </div>
                    {/* Shine */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent mix-blend-overlay rotate-45" />
                </motion.div>

                <div>
                    <h4 className="text-[#fcfcfc] font-bold text-lg leading-tight truncate max-w-[150px]">Sundress</h4>
                    <p className="text-[#fcfcfc]/60 font-medium text-sm truncate max-w-[150px]">A$AP Rocky</p>
                </div>
            </div>
        </motion.div>
    );
}
