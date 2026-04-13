"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import MangoScrollCanvas from "./components/MangoScrollCanvas";
import TextOverlay from "./components/TextOverlay";
import LoadingScreen from "./components/LoadingScreen";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!isLoaded && <LoadingScreen />}
      </AnimatePresence>

      {/* Main Experience - Visible but maybe hidden/static behind loader initially */}
      <main className={`relative w-full bg-[#050505] transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>

        {/* Scroll Container */}
        <div className="relative h-[400vh]">
          <MangoScrollCanvas onLoaded={() => setTimeout(() => setIsLoaded(true), 1500)} />
          <TextOverlay />
        </div>

        {/* Conversion Section */}
        <section className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center bg-[#050505] px-6 text-center">
          <div className="max-w-3xl space-y-8">
            <h2 className="text-5xl font-serif font-bold tracking-tighter text-white/90 md:text-7xl">
              Order the <span className="font-cursive text-amber-500 font-normal">El Mago</span> Experience
            </h2>
            <p className="mx-auto max-w-xl text-lg text-white/60 md:text-xl font-light tracking-wide">
              Crafted from real Alphonso mangoes. Bottled for bold flavor. Experience the transformation in every sip.
            </p>

            <button
              className="group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-full bg-white px-12 text-lg font-bold tracking-wide text-black transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,193,7,0.5)] focus:outline-none"
            >
              <span className="relative z-10 group-hover:text-black font-serif tracking-widest uppercase">Order Now</span>
              <div className="absolute inset-0 -z-10 translate-y-full bg-amber-500 transition-transform duration-300 group-hover:translate-y-0" />
            </button>
          </div>
        </section>

      </main>
    </>
  );
}
