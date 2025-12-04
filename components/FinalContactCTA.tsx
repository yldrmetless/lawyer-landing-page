"use client";

import { motion } from "framer-motion";

export default function FinalContactCTA() {
  return (
    <section
      id="iletisim"
      className="relative w-full py-12 md:py-20 bg-[#0f1d1a] overflow-hidden"
    >
      {/* Optional: Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto px-4 md:px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Orange Label */}
        <p className="text-law-orange font-semibold text-sm md:text-lg tracking-wide">
          İletişime Geçin
        </p>

        {/* Main Heading */}
        <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-snug md:leading-tight">
          Deneyimli avukatlarımız her
          <br />
          türlü sorunuzu yanıtlamak için
          <br />
          hazırdır.
        </h2>

        {/* CTA Button */}
        <motion.a
          href="#iletisim"
          className="mt-8 md:mt-10 inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-law-orange text-white rounded-full font-medium text-base hover:bg-law-orange-dark transition-colors duration-200"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 8px 30px rgba(232, 168, 124, 0.5)",
          }}
          whileTap={{ scale: 0.97 }}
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
        </motion.a>
      </motion.div>
    </section>
  );
}

