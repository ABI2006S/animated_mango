"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
        >
            <div className="flex flex-col items-center gap-4">
                <div className="h-1 w-24 overflow-hidden rounded-full bg-white/20">
                    <motion.div
                        className="h-full bg-white"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
                <p className="text-sm font-medium tracking-widest text-white/60 uppercase">
                    Preparing the experience
                </p>
            </div>
        </motion.div>
    );
}
