"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-72px)] md:min-h-0 md:h-[90vh] overflow-hidden mt-[72px] md:mt-0">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-bg.jpg')",
        }}
      />

      {/* Gradient Overlay - Same for mobile and desktop (left to right fade) */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            to right,
            rgba(11, 71, 58, 0.9) 0%,
            rgba(11, 71, 58, 0.8) 30%,
            rgba(11, 71, 58, 0.5) 60%,
            rgba(11, 71, 58, 0.3) 80%,
            rgba(11, 71, 58, 0.15) 100%
          )`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full min-h-[calc(100vh-72px)] md:min-h-0 max-w-6xl mx-auto px-6 lg:px-12 flex flex-col justify-center md:flex-row md:items-center">
        <motion.div
          className="w-full md:w-2/3 lg:w-1/2 text-center md:text-left flex flex-col items-center md:items-start"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Heading */}
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight mb-4 md:mb-6"
            variants={itemVariants}
          >
            Adaleti Savunmak,
            <br />
            Sonuçlar Sunmak
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            className="text-white/90 text-sm sm:text-base md:text-xl leading-relaxed mb-6 md:mb-8 max-w-md md:max-w-lg mx-auto md:mx-0"
            variants={itemVariants}
          >
            Hukuk büromuz, haklarınızı korumak ve hedeflerinize ulaşmak için
            hukuki uzmanlığı kişiselleştirilmiş çözümlerle birleştirir.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="mx-auto md:mx-0">
            <motion.a
              href="#iletisim"
              className="inline-flex items-center gap-2.5 px-6 py-3 md:py-3.5 bg-law-orange text-white rounded-full font-medium text-sm sm:text-base md:text-lg hover:bg-law-orange-dark transition-colors duration-200"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 8px 25px rgba(232, 168, 124, 0.4)",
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
                className="md:w-5 md:h-5"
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
        </motion.div>
      </div>
    </section>
  );
}
