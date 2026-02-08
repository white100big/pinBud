"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollCanvasProps {
    frameCount: number;
    onFrameUpdate: (frame: number) => void;
    onComplete?: () => void;
    fps?: number;
}

export default function ScrollCanvas({
    frameCount,
    onFrameUpdate,
    onComplete,
    fps = 24
}: ScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const frameRef = useRef(1);
    const requestRef = useRef<number>(0);
    const lastTimeRef = useRef<number>(0);

    // 이미지 프리로딩
    useEffect(() => {
        let isCancelled = false;
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const imagePromises = [];

            for (let i = 1; i <= frameCount; i++) {
                const frameNum = String(i).padStart(3, "0");
                const img = new Image();
                img.src = `/images/sequence/ezgif-frame-${frameNum}.jpg`;

                const promise = new Promise((resolve) => {
                    img.onload = () => resolve(img);
                    img.onerror = () => resolve(null);
                });

                imagePromises.push(promise);
                loadedImages.push(img);
            }

            await Promise.all(imagePromises);

            if (!isCancelled) {
                setImages(loadedImages);
                setIsLoaded(true);
            }
        };

        loadImages();
        return () => { isCancelled = true; };
    }, [frameCount]);

    // 자동 재생 엔진
    useEffect(() => {
        if (!isLoaded || images.length === 0) return;

        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!canvas || !context) return;

        const animate = (time: number) => {
            if (!lastTimeRef.current) lastTimeRef.current = time;
            const deltaTime = time - lastTimeRef.current;
            const interval = 1000 / fps;

            if (deltaTime >= interval) {
                lastTimeRef.current = time - (deltaTime % interval);

                const currentIndex = Math.floor(frameRef.current);
                const image = images[currentIndex - 1];

                if (image && image.complete) {
                    const { width: canvasWidth, height: canvasHeight } = canvas;
                    const { width: imageWidth, height: imageHeight } = image;

                    const ratio = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight);
                    const newWidth = imageWidth * ratio;
                    const newHeight = imageHeight * ratio;
                    const x = (canvasWidth - newWidth) / 2;
                    const y = (canvasHeight - newHeight) / 2;

                    context.clearRect(0, 0, canvasWidth, canvasHeight);
                    context.drawImage(image, x, y, newWidth, newHeight);

                    // [안정성 확보] 직접 콜백 호출
                    onFrameUpdate(currentIndex);
                }

                if (frameRef.current < frameCount) {
                    frameRef.current += 1;
                } else {
                    if (onComplete) onComplete();
                    return;
                }
            }

            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [isLoaded, images, frameCount, fps, onFrameUpdate, onComplete]);

    // 리사이즈
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
            <canvas
                ref={canvasRef}
                className="block w-full h-full object-cover"
                style={{ opacity: isLoaded ? 1 : 0, transition: "opacity 1s ease-in-out" }}
            />

            {/* 로딩 인디케이터 */}
            {!isLoaded && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#03140A] gap-4">
                    <div className="w-12 h-12 border-4 border-[#00FF94] border-t-transparent rounded-full animate-spin" />
                </div>
            )}

            {/* 비네팅 */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(3,20,10,0.4)_100%)]" />
        </div>
    );
}
