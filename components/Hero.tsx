"use client";
import Image from "next/image";
import herobanner from "../app/src/images/hero-banner.png";
import locationIcon from "../app/src/images/location-icon.svg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      <div className="absolute inset-0 z-0">
        {/* <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-primary-dark/60 to-primary-dark z-10"></div>
        <div className="w-full h-full bg-gradient-to-r from-primary-blue/20 via-primary-teal/20 to-primary-blue/20"></div> */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${herobanner.src || herobanner}')`,
            backgroundColor: "rgba(255,0,0,0.1)",
          }}
        ></div>
      </div>
      <div className="container mx-auto px-4 relative z-20 text-center">
        <h5 className="bg-black/70 inline-flex items-center justify-center rounded-full px-5 py-2 mb-3">
          <span
            className="bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] 
           bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient font-semibold text-sm md:text-base"
          >
            Bengaluru's first ever touchless and automatic car wash
          </span>
        </h5>
        <h2 className="text-5xl md:text-[100px] font-bold mb-6">
          Your Car Deserves <br></br>The Ultimate{" "}
          <span
            className="bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] 
           bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient"
          >
            CLEAN
          </span>
        </h2>
        <p className="text-sm md:text-base text-white mb-4 max-w-3xl mx-auto font-poppins">
          State-of-the-art automatic car washing with precision technology. Your
          vehicle deserves the best care.
        </p>
        <p className="text-[#BCC3D7] mb-8 text-xs flex items-center justify-center gap-2 flex-wrap">
          <Image
            src={locationIcon}
            alt="Location Icon"
            width={16}
            height={16}
          />
          126/D, Magadi Main Rd, Vishwaneedam, Post, Byadarahalli, Bengaluru,
          Karnataka 560091
        </p>
        <a
          href="#contact"
          className="inline-block bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] 
           bg-[length:200%_200%]  text-white px-8 py-4 rounded-full font-semibold text-lg"
        >
          CONTACT US
        </a>
      </div>
    </section>
  );
}
