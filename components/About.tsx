"use client";

import { useState } from "react";
import Image from "next/image";
import aboutbg from "../app/src/images/about-bg.png";
import aboutImage from "../app/src/images/about-image.jpg";
import playBtn from "../app/src/images/play-btn.svg";

export default function About() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const openVideo = () => {
    setIsVideoOpen(true);
  };

  const closeVideo = () => {
    setIsVideoOpen(false);
  };

  return (
    <>
      <section
        id="about"
        className="py-20 bg-primary-dark bg-cover bg-center"
        style={{
          backgroundImage: `url('${aboutbg.src || aboutbg}')`,
        }}
      >
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center justify-center bg-[#F59921]/20 text-primary-orange px-4 py-2 rounded-full text-sm font-semibold mb-[60px] min-w-[148px] min-h-[40px]">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-[80px] font-bold mb-10">
                About{" "}
                <span
                  className="bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] 
           bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient"
                >
                  SP360
                </span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Bengaluru's first-ever touchless car wash delivers a fast,
                efficient, and completely scratch-free cleaning experience. With
                advanced touchless technology, your car gets a thorough wash
                without any physical contact—ensuring no scratches left behind.
              </p>
            </div>
            <div className="relative">
              <div className="w-full aspect-square rounded-full overflow-hidden cursor-pointer group">
                <div className="w-full h-full bg-black flex items-center justify-center relative">
                  <Image
                    src={aboutImage}
                    alt="About Image"
                    width={1000}
                    height={1000}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* <button
                    onClick={openVideo}
                    className="absolute inset-0 flex items-center justify-center z-10 hover:scale-110 transition-transform duration-300"
                    aria-label="Play video"
                  >
                    <Image
                      src={playBtn}
                      alt="Play button"
                      width={100}
                      height={100}
                      className="drop-shadow-2xl"
                    />
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeVideo}
        >
          <div
            className="relative w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeVideo}
              className="absolute -top-12 right-0 text-white hover:text-primary-orange transition-colors text-2xl font-bold"
              aria-label="Close video"
            >
              ✕
            </button>
            <video
              src="/videos/car-wash-video.mp4"
              controls
              autoPlay
              className="w-full h-full rounded-lg"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
