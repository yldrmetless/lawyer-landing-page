"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navItems = [
  { label: "Hakkımızda", href: "/about", isExternal: false },
  { label: "Hizmetlerimiz", href: "/#hizmetlerimiz", isExternal: false },
  { label: "Blog", href: "/#blog", isExternal: false },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link
              href="/"
              className="text-xl font-bold text-gray-900 tracking-tight"
            >
              LOGO
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-gray-700 hover:text-law-green transition-colors duration-200 font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <motion.div whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(232, 168, 124, 0.4)" }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/#iletisim"
                  className="px-6 py-2.5 bg-law-orange text-white rounded-full font-medium hover:bg-law-orange-dark transition-colors duration-200 inline-block"
                >
                  İletişim
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-full bg-law-orange text-white"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 1H19M1 7H19M1 13H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
    </>
  );
}

