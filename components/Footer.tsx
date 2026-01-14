"use client";

import Image from "next/image";
import sp360Logo from "../app/src/images/sp-360-logo.svg";
import locationIcon from "../app/src/images/location-icon.svg";
import phoneIcon from "../app/src/images/phone-icon.svg";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#111] py-12 md:py-16 pb-6 md:pb-10">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="/">
              <Image src={sp360Logo} alt="SP-360 Logo" />
            </Link>
            <p className="text-white text-sm mt-3">
              First ever touchless automatic car wash
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3 text-sm text-[#BCC3D7]">
              <li>Automatic Car Wash</li>
              <li>Interior Detailing</li>
              <li>Body Scratch Remover</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start gap-3">
                <Image
                  src={locationIcon}
                  alt="Location Icon"
                  width={18}
                  height={18}
                />
                <span className="text-sm">
                  126/D, Magadi Main Rd, Vishwaneedam, Post, Byadarahalli,
                  Bengaluru, Karnataka 560091
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={phoneIcon}
                  alt="Phone Icon"
                  width={18}
                  height={18}
                />
                <span className="text-sm">090364 71357</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <h5 className="text-sm text-[#BCC3D7]">Copyright © 2025. </h5>
          <div className="flex gap-6 text-sm text-[#BCC3D7]">
            <a href="#" className="hover:text-primary-orange transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-orange transition">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
