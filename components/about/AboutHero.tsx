"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[500px] md:min-h-[500px] mt-[72px] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[#172423]">
        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 139, 139, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 139, 139, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#172423]/90 via-[#172423]/80 to-[#172423]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-4 md:px-6 h-full flex flex-col justify-center items-center py-16 md:py-24">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Orange Label */}
          <motion.p
            className="text-law-orange font-extrabold text-xl md:text-[30px] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hakkımızda
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            className="text-white font-extrabold text-3xl md:text-4xl lg:text-5xl leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Adalete adanmış, dürüstlükle hareket eden.
          </motion.h1>

          {/* CTA Button */}
          <motion.div
            className="mt-8 md:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 30px rgba(232, 168, 124, 0.5)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href="/#iletisim"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-law-orange text-white rounded-full font-bold text-base hover:bg-law-orange-dark transition-colors duration-200"
              >
                {/* Phone Icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                İletişime Geçin
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

