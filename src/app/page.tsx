"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <Loader onComplete={handleLoadComplete} />}

      {!isLoading && (
        <>
          <CustomCursor />
          <Navbar />
          <SmoothScroll>
            <main className="noise-overlay">
              <Hero />
              <About />
              <Projects />
              <Footer />
            </main>
          </SmoothScroll>
        </>
      )}
    </>
  );
}
