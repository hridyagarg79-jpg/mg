"use client";

import { motion } from "framer-motion";

export function WeatherCard() {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-md border border-white/10 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col justify-between overflow-hidden relative min-h-[220px]"
        >
            {/* Soft monochrome glow */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-[40px] pointer-events-none" />

            {/* Header: Location */}
            <div className="flex justify-between items-start z-10 relative">
                <span className="text-xs font-bold uppercase tracking-widest text-[#fcfcfc] opacity-80">Location</span>
                <span className="w-2 h-2 rounded-full bg-[#fcfcfc] animate-pulse mt-1" />
            </div>

            {/* Content: Weather & Temp */}
            <div className="flex flex-col mt-4 z-10 relative">
                <div className="flex items-center gap-4">
                    {/* Animated Sun & Cloud */}
                    <div className="relative w-16 h-16 shrink-0">
                        {/* Sun (Monochrome circle) */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                            className="absolute top-0 right-0 w-12 h-12 rounded-full bg-transparent border-[4px] border-[#fcfcfc] border-dashed"
                        />
                        {/* Cloud */}
                        <motion.div
                            animate={{ y: [-2, 2, -2] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute bottom-2 left-0 w-14 h-8 bg-white/20 backdrop-blur-md rounded-full shadow-md border border-white/20"
                        >
                            <div className="absolute -top-4 left-2 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full border border-white/20" />
                            <div className="absolute -top-2 right-2 w-6 h-6 bg-white/20 backdrop-blur-md rounded-full border border-white/20" />
                        </motion.div>
                    </div>

                    <div>
                        <h4 className="text-4xl font-bold text-[#fcfcfc] tracking-tighter tabular-nums leading-none mb-1">
                            72°
                        </h4>
                        <p className="text-[#fcfcfc]/60 font-medium tracking-tight">Sunny & Clear</p>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="font-semibold text-lg text-[#fcfcfc] flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#fcfcfc]"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        Los Angeles, CA
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
