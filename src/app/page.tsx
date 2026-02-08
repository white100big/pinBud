"use client";

import ScrollCanvas from "@/components/ScrollCanvas";
import { useState } from "react";

export default function Home() {
    const [currentFrame, setCurrentFrame] = useState(1);
    const [isFinished, setIsFinished] = useState(false);

    // [OPTIMIZED] 오버랩 구간을 30프레임으로 확대하여 더 우아한 크로스페이드 구현
    // Hero(1-70) & Extraction(50-120) => 50~70에서 20프레임 겹침
    // Extraction(50-120) & Freshness(100-155) => 100~120에서 20프레임 겹침
    const isHeroVisible = currentFrame >= 1 && currentFrame < 70;
    const isExtractionVisible = currentFrame >= 50 && currentFrame < 120;
    const isFreshnessVisible = currentFrame >= 100 && currentFrame < 160;
    const isClarityVisible = currentFrame >= 145 && currentFrame < 195;
    const isCtaVisible = currentFrame >= 185;

    return (
        <main className="relative w-full h-screen bg-[#03140A] overflow-hidden select-none">

            {/* LAYER 1: CANVAS (Background) */}
            <div className="absolute inset-0 z-0">
                <ScrollCanvas
                    frameCount={200}
                    fps={24}
                    onFrameUpdate={setCurrentFrame}
                    onComplete={() => setIsFinished(true)}
                />
            </div>

            {/* LAYER 2: TEXT OVERLAY (Fixed Foreground)
          [핵심 전략] CSS opacity-0 vs opacity-100 클래스 사용
          transition-all duration-1000 을 통해 부드러운 페이드 효과 자동 적용
      */}
            <div className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center p-6 md:p-32">

                {/* SECTION 1: HERO */}
                <div
                    className={`absolute inset-0 flex flex-col items-center justify-center text-center gap-8 transition-all duration-[2000ms] ease-in-out ${isHeroVisible
                        ? "opacity-100 translate-y-0 scale-100 blur-0"
                        : "opacity-0 translate-y-10 scale-95 blur-sm"
                        }`}
                >
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-[#A6F0FF] text-xs md:text-base font-bold tracking-[1em] uppercase opacity-70">
                            PinBud Essence
                        </span>
                        <div className="w-16 h-[1px] bg-[#A6F0FF]/40" />
                    </div>
                    <h2 className="text-white text-5xl md:text-9xl font-black leading-tight tracking-tight drop-shadow-2xl">
                        머리 끝까지 전해지는<br /><span className="text-[#00FF94]">압도적 청량함</span>
                    </h2>
                </div>

                {/* SECTION 2: EXTRACTION */}
                <div
                    className={`absolute inset-0 flex flex-col items-start justify-center md:pl-48 gap-8 transition-all duration-[2000ms] ease-in-out ${isExtractionVisible
                        ? "opacity-100 translate-x-0 blur-0"
                        : "opacity-0 -translate-x-10 blur-sm"
                        }`}
                >
                    <div className="flex flex-col items-start gap-4">
                        <span className="text-[#A6F0FF] text-xs md:text-base font-bold tracking-[1em] uppercase opacity-70">
                            Nature Meets Tech
                        </span>
                        <div className="w-20 h-[4px] bg-[#00FF94]" />
                    </div>
                    <h2 className="text-white text-5xl md:text-9xl font-black leading-tight tracking-tight drop-shadow-2xl">
                        스위스산 파인 에센스,<br />초저온 추출의 정수
                    </h2>
                </div>

                {/* SECTION 3: FRESHNESS */}
                <div
                    className={`absolute inset-0 flex flex-col items-center justify-center text-center gap-8 transition-all duration-[2000ms] ease-in-out ${isFreshnessVisible
                        ? "opacity-100 scale-100 blur-0"
                        : "opacity-0 scale-110 blur-md"
                        }`}
                >
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-[#A6F0FF] text-xs md:text-base font-bold tracking-[1em] uppercase opacity-70">
                            Ultimate Freshness
                        </span>
                        <div className="w-16 h-[1px] bg-[#A6F0FF]/40" />
                    </div>
                    <h2 className="text-[#A6F0FF] text-5xl md:text-[10rem] font-black leading-tight tracking-tighter drop-shadow-[0_0_60px_rgba(166,240,255,0.5)]">
                        시원함을 온몸으로<br />느껴보세요
                    </h2>
                </div>

                {/* SECTION 4: CLARITY */}
                <div
                    className={`absolute inset-0 flex flex-col items-center justify-center text-center gap-8 transition-all duration-[2000ms] ease-in-out ${isClarityVisible
                        ? "opacity-100 translate-y-0 blur-0"
                        : "opacity-0 translate-y-10 blur-sm"
                        }`}
                >
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-[#A6F0FF] text-xs md:text-base font-bold tracking-[1em] uppercase opacity-70">
                            Mental Clarity
                        </span>
                        <div className="w-16 h-[1px] bg-[#A6F0FF]/40" />
                    </div>
                    <h2 className="text-white text-5xl md:text-9xl font-black leading-tight tracking-tight drop-shadow-2xl">
                        번잡한 일상 속,<br /><span className="text-white md:text-[6rem] font-black block mt-8 border-t border-white/20 pt-8 opacity-90">가장 선명한 휴식</span>
                    </h2>
                </div>

                {/* SECTION 5: FINAL CTA */}
                <div
                    className={`absolute inset-0 flex flex-col items-center justify-center gap-20 transition-all duration-[2000ms] ease-in-out ${isCtaVisible
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-90"
                        }`}
                >
                    <div className="text-center">
                        <h2 className="text-white text-8xl md:text-[16rem] font-black tracking-tighter mb-4 drop-shadow-2xl italic">
                            SOL-UI-NUN
                        </h2>
                        <p className="text-[#00FF94] text-xl md:text-5xl font-bold tracking-[1.5em] uppercase opacity-90 drop-shadow-[0_0_40px_rgba(0,255,148,0.5)]">
                            Drink the Forest
                        </p>
                    </div>

                    {isFinished && (
                        <button
                            className="group relative px-28 py-10 bg-[#00FF94] rounded-full overflow-hidden transition-all hover:scale-110 hover:shadow-[0_0_120px_rgba(0,255,148,0.8)] pointer-events-auto animate-fade-in-up"
                        >
                            <span className="relative z-10 text-[#03140A] font-black tracking-[0.5em] uppercase text-3xl">
                                Experience Now
                            </span>
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-40 transition-opacity" />
                        </button>
                    )}
                </div>

            </div>

            {/* SYSTEM INFO */}
            <div className="fixed top-12 left-12 z-[10000] pointer-events-none flex items-center gap-4 opacity-40">
                <div className="w-10 h-[2px] bg-[#00FF94]" />
                <span className="text-[#00FF94] text-[10px] font-bold tracking-[0.6em] uppercase font-mono">
                    Final Stable Build
                </span>
            </div>
        </main>
    );
}
