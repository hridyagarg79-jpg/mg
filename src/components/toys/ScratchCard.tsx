"use client";

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function ScratchCard() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isScratched, setIsScratched] = useState(false);
    const [isDrawing, setIsDrawing] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const container = containerRef.current;

        if (!canvas || !ctx || !container) return;

        // Set canvas size to match container perfectly
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        // Fill with frosted glass effect color
        ctx.fillStyle = '#1a1a1a'; // Dark gray
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add some noise/texture to look like a scratch card
        for (let i = 0; i < 5000; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.2)';
            ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
        }

        // Add "Scratch Me" text
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#444444'; // Subtle gray
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCRATCH ME', canvas.width / 2, canvas.height / 2);

        // Scratch functionality
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.lineWidth = 40;

        const getMousePos = (e: MouseEvent | TouchEvent) => {
            const rect = canvas.getBoundingClientRect();
            const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
            const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
            return {
                x: clientX - rect.left,
                y: clientY - rect.top
            };
        };

        const checkScratchCompletion = () => {
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const pixels = imageData.data;
            let transparentPixels = 0;
            const totalPixels = pixels.length / 4;

            // Check alpha channel
            for (let i = 3; i < pixels.length; i += 4) {
                if (pixels[i] === 0) transparentPixels++;
            }

            const percentScratched = transparentPixels / totalPixels;
            if (percentScratched > 0.5 && !isScratched) {
                setIsScratched(true);
                // Clear the rest of the canvas smoothly
                canvas.style.transition = 'opacity 0.5s';
                canvas.style.opacity = '0';
                setTimeout(() => {
                    canvas.style.display = 'none';
                }, 500);
            }
        };

        const handleStart = (e: MouseEvent | TouchEvent) => {
            setIsDrawing(true);
            const { x, y } = getMousePos(e);
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y); // Draw a dot
            ctx.stroke();
        };

        const handleMove = (e: MouseEvent | TouchEvent) => {
            if (!isDrawing) return;
            e.preventDefault(); // Prevent scrolling on touch
            const { x, y } = getMousePos(e);
            ctx.lineTo(x, y);
            ctx.stroke();
        };

        const handleEnd = () => {
            setIsDrawing(false);
            checkScratchCompletion();
        };

        // Event listeners
        canvas.addEventListener('mousedown', handleStart);
        canvas.addEventListener('mousemove', handleMove);
        canvas.addEventListener('mouseup', handleEnd);
        canvas.addEventListener('mouseleave', handleEnd);

        canvas.addEventListener('touchstart', handleStart, { passive: false });
        canvas.addEventListener('touchmove', handleMove, { passive: false });
        canvas.addEventListener('touchend', handleEnd);

        return () => {
            canvas.removeEventListener('mousedown', handleStart);
            canvas.removeEventListener('mousemove', handleMove);
            canvas.removeEventListener('mouseup', handleEnd);
            canvas.removeEventListener('mouseleave', handleEnd);

            canvas.removeEventListener('touchstart', handleStart);
            canvas.removeEventListener('touchmove', handleMove);
            canvas.removeEventListener('touchend', handleEnd);
        };
    }, [isScratched]);

    return (
        <motion.div
            ref={containerRef}
            whileHover={{ scale: 1.02 }}
            className="col-span-1 row-span-1 rounded-[2.5rem] bg-white/5 backdrop-blur-md border border-white/10 p-8 flex flex-col justify-center items-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative overflow-hidden h-full min-h-[200px]"
        >
            {/* The revealed secret/prize */}
            <div className="text-center z-10 flex flex-col items-center">
                <span className="text-4xl mb-4 text-[#fcfcfc] animate-bounce">↓</span>
                <span className="text-sm font-bold tracking-widest text-[#fcfcfc] uppercase">Vibe Check Passed</span>
                <span className="text-xs text-[#fcfcfc]/60 mt-2 font-medium">10% off your first project</span>
            </div>

            {/* The scratchable canvas overlay */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full z-20 cursor-crosshair rounded-[2.5rem]"
            />
        </motion.div>
    );
}
