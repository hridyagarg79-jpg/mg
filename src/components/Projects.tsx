"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const PROJECTS = [
    {
        id: "finvest",
        title: "Finvest Dashboard",
        category: "Product Design",
        image: "/projects/fintech.png",
        accent: "#86efac", // pastel green
        description: "Cryptocurrency portfolio tracker with real-time charts and glassmorphism UI.",
        fullDescription: "A comprehensive dashboard designed for crypto traders to monitor their portfolios, analyze market trends in real-time, and execute trades seamlessly. Focus was placed on creating a calming, trustworthy UI (glassmorphism) in a typically high-stress environment.",
        techStack: ["React", "Framer Motion", "Tailwind", "D3.js"],
        link: "#"
    },
    {
        id: "hoverly",
        title: "Hoverly RealEstate",
        category: "Mobile Design",
        image: "/projects/realestate.png",
        accent: "#f9a8d4", // pastel pink
        description: "Luxury property listings with immersive photography and smart search.",
        fullDescription: "A mobile-first real estate platform that prioritizes high-quality imagery and a frictionless search experience. The app uses smooth transitions and micro-interactions to make browsing million-dollar homes feel as premium as the properties themselves.",
        techStack: ["React Native", "Expo", "GraphQL"],
        link: "#"
    },
    {
        id: "clava",
        title: "Clava Learning",
        category: "EdTech",
        image: "/projects/edtech.png",
        accent: "#93c5fd", // pastel blue
        description: "Interactive learning platform with progress tracking and gamification.",
        fullDescription: "An engaging educational platform designed for Gen Z students. It incorporates gamified elements, progress tracking, and interactive video modules to increase retention and make learning feel like playing a game.",
        techStack: ["Next.js", "TypeScript", "Prisma"],
        link: "#"
    },
    {
        id: "truston",
        title: "Truston AI-Banking",
        category: "FinTech",
        image: "/projects/aibanking.png",
        accent: "#fde68a", // pastel yellow
        description: "AI-powered banking with smart insights and predictive analytics.",
        fullDescription: "A conceptual banking app that uses machine learning to categorize spending, predict future expenses, and offer personalized financial advice in a conversational UI format.",
        techStack: ["Vue.js", "Python", "TensorFlow"],
        link: "#"
    },
    {
        id: "neural",
        title: "Neural Interface",
        category: "Fun Experiment",
        image: "/projects/neural.png",
        accent: "#fbcfe8", // pastel pink light
        description: "Network visualization with interconnected nodes and real-time data flow.",
        fullDescription: "An experimental WebGL project visualizing complex network data as a living, breathing organism. Nodes react to cursor proximity and emit data pulses along connected paths.",
        techStack: ["Three.js", "WebGL", "GSAP"],
        link: "#"
    },
    {
        id: "vibe",
        title: "Vibe Studio",
        category: "Creative Tool",
        image: "/projects/studio.png",
        accent: "#c4b5fd", // pastel purple
        description: "Design workspace with collaborative tools and an intuitive canvas.",
        fullDescription: "A collaborative browser-based design tool focused on rapid prototyping and moodboarding. Features multi-player cursors, drag-and-drop asset management, and a distraction-free UI.",
        techStack: ["React", "Zustand", "WebSockets"],
        link: "#"
    },
];

function ProjectCard({
    project,
    index,
    onClick,
}: {
    project: (typeof PROJECTS)[0];
    index: number;
    onClick: () => void;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouse = (e: React.MouseEvent) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setTilt({
            x: (y - 0.5) * -15,
            y: (x - 0.5) * 15,
        });
    };

    const reset = () => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
        >
            <motion.div
                ref={cardRef}
                layoutId={`project-container-${project.id}`}
                onClick={onClick}
                className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/3] border border-white/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] bg-white/5 cursor-none h-full backdrop-blur-md"
                style={{
                    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    transition: isHovered ? "transform 0.1s" : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                onMouseMove={(e) => {
                    handleMouse(e);
                    setIsHovered(true);
                }}
                onMouseLeave={reset}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-text="Expand"
            >
                {/* Project image with greyscale filter that becomes full color on hover */}
                <motion.div layoutId={`project-image-container-${project.id}`} className="absolute inset-0">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 filter grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </motion.div>

                {/* Dark gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/95 via-[#0a0a0a]/50 to-transparent pointer-events-none" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-8">
                    <div>
                        <motion.span
                            layoutId={`project-category-${project.id}`}
                            className="inline-block px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold border border-white/10 bg-white/10 text-[#fcfcfc] backdrop-blur-sm shadow-sm transition-colors duration-500 group-hover:bg-white/20"
                            style={{ color: isHovered ? project.accent : "#fcfcfc" }}
                        >
                            {project.category}
                        </motion.span>
                    </div>
                    <div>
                        <motion.h3
                            layoutId={`project-title-${project.id}`}
                            className="text-2xl md:text-3xl font-bold leading-tight mb-3 text-[#fcfcfc]"
                        >
                            {project.title}
                        </motion.h3>
                        <motion.p
                            layoutId={`project-desc-${project.id}`}
                            className="text-sm font-medium text-[#fcfcfc]/70 leading-relaxed max-w-[90%]"
                        >
                            {project.description}
                        </motion.p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Disable body scroll when modal is open
    useEffect(() => {
        if (selectedId) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => { document.body.style.overflow = "auto"; };
    }, [selectedId]);

    const activeProject = PROJECTS.find(p => p.id === selectedId);

    return (
        <section
            id="work"
            ref={sectionRef}
            className="relative py-32 md:py-48 px-6 md:px-10 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xs font-bold text-pastel-blue uppercase tracking-[0.3em] mb-4 border border-pastel-blue/30 bg-pastel-blue/10 px-4 py-2 rounded-full"
                    >
                        Selected Work
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold text-[#fcfcfc] tracking-tight mb-8"
                    >
                        Things I&apos;ve <span className="text-pastel-blue italic font-[family-name:var(--font-display)] drop-shadow-[0_0_15px_rgba(147,197,253,0.4)]">built.</span>
                    </motion.h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Column */}
                    <div className="flex flex-col gap-8 lg:gap-12 md:mt-24">
                        {PROJECTS.filter((_, i) => i % 2 === 0).map((project, i) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={i}
                                onClick={() => setSelectedId(project.id)}
                            />
                        ))}
                    </div>
                    {/* Right Column */}
                    <div className="flex flex-col gap-8 lg:gap-12">
                        {PROJECTS.filter((_, i) => i % 2 !== 0).map((project, i) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={i}
                                onClick={() => setSelectedId(project.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* EXPANDED MODAL POPOVER */}
            <AnimatePresence>
                {selectedId && activeProject && (
                    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-10 pointer-events-auto">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedId(null)}
                            className="absolute inset-0 bg-black/20 backdrop-blur-sm cursor-pointer"
                        />

                        {/* Modal Container */}
                        <motion.div
                            layoutId={`project-container-${activeProject.id}`}
                            className="relative w-full max-w-5xl h-[85vh] md:h-[80vh] bg-[#1a1a1a] rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 z-10"
                        >
                            {/* Close Button */}
                            <motion.button
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                onClick={() => setSelectedId(null)}
                                className="absolute top-6 right-6 z-50 w-12 h-12 bg-black/50 backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all cursor-none shadow-sm border border-white/10"
                                data-cursor-text="Close"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </motion.button>

                            {/* Left: Image Hero */}
                            <motion.div layoutId={`project-image-container-${activeProject.id}`} className="relative w-full h-64 md:h-full md:w-[45%] lg:w-1/2 shrink-0">
                                <Image
                                    src={activeProject.image}
                                    alt={activeProject.title}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#1a1a1a] to-transparent md:from-[#1a1a1a]/0 md:via-[#1a1a1a]/0 md:to-[#1a1a1a] opacity-90" />
                            </motion.div>

                            {/* Right: Content details */}
                            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center h-full overflow-y-auto flex-1">
                                <motion.span
                                    layoutId={`project-category-${activeProject.id}`}
                                    className="inline-block px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-bold border border-white/10 bg-white/5 w-fit shadow-sm mb-6"
                                    style={{ color: activeProject.accent }}
                                >
                                    {activeProject.category}
                                </motion.span>

                                <motion.h3
                                    layoutId={`project-title-${activeProject.id}`}
                                    className="text-4xl lg:text-5xl font-bold leading-tight mb-6 text-[#fcfcfc]"
                                >
                                    {activeProject.title}
                                </motion.h3>

                                <motion.p
                                    layoutId={`project-desc-${activeProject.id}`}
                                    className="text-lg font-medium text-[#fcfcfc]/70 leading-relaxed max-w-[90%] mb-8"
                                >
                                    {activeProject.fullDescription}
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: 0.2 }}
                                    className="mb-10"
                                >
                                    <h4 className="text-sm font-bold text-[#fcfcfc]/50 uppercase tracking-widest mb-4">Tech Stack</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {activeProject.techStack.map(tech => (
                                            <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-semibold text-[#fcfcfc]/80 shadow-sm">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>

                                <motion.a
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: 0.3 }}
                                    href={activeProject.link}
                                    className="w-fit inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#0a0a0a] font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] group cursor-none"
                                    data-cursor-text="Launch"
                                >
                                    View Live Site
                                    <svg className="group-hover:translate-x-1 transition-transform" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                                </motion.a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
