"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";

const FRAME_COUNT = 40;

interface MangoScrollCanvasProps {
    onLoaded?: () => void;
}

export default function MangoScrollCanvas({ onLoaded }: MangoScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Track scroll progress of the entire window/page
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.1,
        damping: 15,
        stiffness: 100,
        restDelta: 0.001
    });

    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        // Preload images
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const frameIndex = i.toString().padStart(3, "0");
            img.src = `/mangoAnimated/ezgif-frame-${frameIndex}.png`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setImagesLoaded(true);
                    if (onLoaded) onLoaded();
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = images[index];

        if (!canvas || !ctx || !img) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw image "contain" style
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.min(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Re-render current frame on resize ? 
                // Ideally we just wait for next scroll update or force one
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize(); // Init size

        return () => window.removeEventListener("resize", handleResize);
    }, []);


    // Sync Scroll to Frames
    useMotionValueEvent(smoothProgress, "change", (latest) => {
        if (!imagesLoaded) return;

        // Map 0-1 to 0-(total-1)
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * FRAME_COUNT)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial draw once loaded
    useEffect(() => {
        if (imagesLoaded) {
            requestAnimationFrame(() => renderFrame(0));
        }
    }, [imagesLoaded]);

    return (
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
            <canvas
                ref={canvasRef}
                className="block h-full w-full object-contain"
            />
        </div>
    );
}
