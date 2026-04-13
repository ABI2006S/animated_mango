"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function TextOverlay() {
    const { scrollYProgress } = useScroll();

    // Section 1: "UNLEASH THE JUICE" (0% - 20%)
    const section1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.2], [1, 1, 0]);
    const section1Y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Section 2: "REAL MANGO. ZERO COMPROMISE." (25% - 45%) - Left Aligned
    const section2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const section2X = useTransform(scrollYProgress, [0.25, 0.35], [-50, 0]);

    // Section 3: "CRAFTED FROM PURE ALPHONSO" (55% - 75%) - Right Aligned
    const section3Opacity = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
    const section3X = useTransform(scrollYProgress, [0.55, 0.65], [50, 0]);

    // Section 4: "TASTE THE TRANSFORMATION" (80% - 100%) - Centered
    const section4Opacity = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const section4Scale = useTransform(scrollYProgress, [0.8, 0.9], [0.9, 1]);

    return (
        <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-center">

            {/* Section 1 */}
            <motion.div
                style={{ opacity: section1Opacity, y: section1Y }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center"
            >
                <h2 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter text-white/90 drop-shadow-2xl">
                    UNLEASH <span className="font-cursive text-amber-500 font-normal">the</span> JUICE
                </h2>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: section2Opacity, x: section2X }}
                className="absolute top-1/2 -translate-y-1/2 left-8 md:left-24 max-w-lg"
            >
                <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-white/90 mb-4">
                    REAL MANGO.<br />ZERO COMPROMISE.
                </h2>
                <p className="text-xl text-white/60 font-cursive text-3xl text-amber-400">
                    Juicy, vibrant, and exploding with flavor.
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: section3Opacity, x: section3X }}
                className="absolute top-1/2 -translate-y-1/2 right-8 md:right-24 max-w-lg text-right"
            >
                <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-white/90 mb-4">
                    CRAFTED FROM <br /> PURE ALPHONSO
                </h2>
                <p className="text-xl text-white/60 font-cursive text-3xl text-amber-400">
                    Nature's finest ingredients in every drop.
                </p>
            </motion.div>

            {/* Section 4 */}
            <motion.div
                style={{ opacity: section4Opacity, scale: section4Scale }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center"
            >
                <h2 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter text-white/90 drop-shadow-2xl">
                    TASTE THE<br />TRANSFORMATION
                </h2>
            </motion.div>

        </div>
    );
}
