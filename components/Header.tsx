"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import sp360Logo from "../app/src/images/sp-360-logo.svg";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-50">
      <div className="container max-w-6xl mx-auto px-4 md:px-10 py-3 flex items-center justify-between bg-primary-dark/95 backdrop-blur-sm rounded-full relative">
        <div className="flex items-center gap-3">
          <Link href="/" onClick={closeMenu}>
            <Image src={sp360Logo} alt="SP-360 Logo" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#home"
            className="text-primary-orange font-semibold hover:text-primary-orange/80 transition text-[18px]"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="text-white hover:text-primary-orange transition text-[18px]"
          >
            About Us
          </Link>
          <Link
            href="#services"
            className="text-white hover:text-primary-orange transition text-[18px]"
          >
            Services
          </Link>
          <Link
            href="#faq"
            className="text-white hover:text-primary-orange transition text-[18px]"
          >
            FAQ
          </Link>
          <Link
            href="#contact"
            className="text-white hover:text-primary-orange transition text-[18px]"
          >
            Contact Us
          </Link>
        </nav>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 p-2 text-white focus:outline-none z-10"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 bg-primary-dark/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg">
            <nav className="flex flex-col p-6 gap-4">
              <Link
                href="#home"
                onClick={closeMenu}
                className="text-primary-orange font-semibold hover:text-primary-orange/80 transition text-[18px] py-2"
              >
                Home
              </Link>
              <Link
                href="#about"
                onClick={closeMenu}
                className="text-white hover:text-primary-orange transition text-[18px] py-2"
              >
                About Us
              </Link>
              <Link
                href="#services"
                onClick={closeMenu}
                className="text-white hover:text-primary-orange transition text-[18px] py-2"
              >
                Services
              </Link>
              <Link
                href="#faq"
                onClick={closeMenu}
                className="text-white hover:text-primary-orange transition text-[18px] py-2"
              >
                FAQ
              </Link>
              <Link
                href="#contact"
                onClick={closeMenu}
                className="text-white hover:text-primary-orange transition text-[18px] py-2"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
