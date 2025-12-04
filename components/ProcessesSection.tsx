"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const processes = [
  {
    id: 1,
    step: "01",
    title: "Danışma",
    description: "Özel ihtiyaçlarınıza uygun uzman hukuki danışmanlık hizmeti sunmak",
    image: "/images/process-1.png",
  },
  {
    id: 2,
    step: "02",
    title: "Strateji ve Planlama",
    description: "Hedeflerinize ulaşmak için size özel bir hukuk stratejisi oluşturmak.",
    image: "/images/process-2.png",
  },
  {
    id: 3,
    step: "03",
    title: "Yürütme",
    description: "Hukuki meselelerinizin çözümü için hukuki stratejiyi uygulamak.",
    image: "/images/process-3.png",
  },
];

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40,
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function ProcessesSection() {
  return (
    <motion.section
      className="py-16 md:py-20 bg-white"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        {/* Heading Block */}
        <div className="text-center mb-10 md:mb-12">
          {/* Small Label */}
          <span className="text-law-orange font-medium text-lg md:text-2xl tracking-wide">
            Süreçler
          </span>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
            Süreçlerimizi Keşfedin
          </h2>
        </div>

        {/* Process Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {processes.map((process) => (
            <motion.div
              key={process.id}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
              variants={cardVariants}
            >
              {/* Background Image */}
              <div className="relative w-full h-72 md:h-80">
                <Image
                  src={process.image}
                  alt={process.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* White Overlay Info Card */}
              <div className="absolute left-4 right-4 bottom-4 md:left-5 md:right-5 md:bottom-5 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-md">
                {/* Step Badge */}
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-law-orange text-white text-sm font-semibold mb-3">
                  {process.step}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {process.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {process.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12 md:mt-16">
          <motion.a
            href="#iletisim"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-law-orange text-white rounded-full font-medium text-base hover:bg-law-orange-dark transition-colors duration-200 w-full max-w-xs md:w-auto md:max-w-none"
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
        </div>
      </div>
    </motion.section>
  );
}

