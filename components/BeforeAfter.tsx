"use client";

import { useState } from "react";
import Image from "next/image";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  const moveSlider = (direction: "left" | "right") => {
    const step = 5;
    if (direction === "left") {
      setSliderPosition((prev) => Math.max(0, prev - step));
    } else {
      setSliderPosition((prev) => Math.min(100, prev + step));
    }
  };

  return (
    <section className="py-10 bg-black">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="bg-[#111111] rounded-2xl overflow-hidden border border-[#111111] p-[40px]">
          <div className="relative w-full h-[500px] md:h-[700px] rounded-lg overflow-hidden">
            {/* Before Image */}
            <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient py-2 px-4 rounded-lg font-bold text-xl md:text-3xl">
              BEFORE
            </div>
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80"
                alt="Before car wash"
                className="object-cover w-full h-full"
                fill
                priority
              />
            </div>

            {/* After Image with Clip Path */}
            <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient py-2 px-4 rounded-lg font-bold text-xl md:text-3xl">
              AFTER
            </div>
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
                alt="After car wash"
                className="object-cover w-full h-full"
                fill
                priority
              />
            </div>

            {/* Slider Control Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-primary-orange z-30 pointer-events-none transition-all duration-100"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 bg-primary-orange rounded-full flex items-center justify-center shadow-lg">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Range Input for Sliding */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
            />

            {/* Arrow Controls */}
            <button
              onClick={() => moveSlider("left")}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 w-12 h-12 bg-primary-orange/80 hover:bg-primary-orange rounded-full flex items-center justify-center transition-all shadow-lg"
              aria-label="Slide left"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => moveSlider("right")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 w-12 h-12 bg-primary-orange/80 hover:bg-primary-orange rounded-full flex items-center justify-center transition-all shadow-lg"
              aria-label="Slide right"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
