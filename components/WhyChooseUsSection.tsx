"use client";

import { motion } from "framer-motion";

const stats = [
  {
    id: 1,
    number: "10+",
    label: "Yıllık Hukuk Deneyimi",
  },
  {
    id: 2,
    number: "35+",
    label: "Memnun Müşteriler",
  },
  {
    id: 3,
    number: "18+",
    label: "Ödül Kazanan",
  },
];

const cardVariants = {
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

const statsContainerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const statItemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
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

export default function WhyChooseUsSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        {/* Main Card */}
        <motion.div
          className="bg-[#FDF6F0] rounded-3xl md:rounded-[32px] py-10 md:py-14 px-6 md:px-12"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-4">
            Neden Bizi Seçmelisiniz
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base md:text-lg text-center max-w-2xl mx-auto mb-6 md:mb-8 leading-relaxed">
            Müşterilerimizin farklı ihtiyaçlarını karşılamak için kapsamlı bir
            dizi hukuki hizmet sunuyoruz.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center mb-10 md:mb-12">
            <motion.a
              href="#iletisim"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-law-orange text-white rounded-full font-medium text-sm sm:text-base hover:bg-law-orange-dark transition-colors duration-200"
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

          {/* Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
            variants={statsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                className="text-center"
                variants={statItemVariants}
              >
                {/* Number */}
                <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-law-orange mb-2">
                  {stat.number}
                </div>
                {/* Label */}
                <div className="text-gray-800 text-sm sm:text-base font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

