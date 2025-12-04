"use client";

import { motion } from "framer-motion";

const cardData = [
  {
    id: 1,
    title: "Adalet",
    subtitle: "Adalet ve güvenilir sonuçlara bağlılık",
    image: "/images/about-card1.png",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Dürüstlük",
    subtitle: "Dürüstlük ve etik uygulamalarla hareket eder.",
    image: "/images/about-card2.png",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Sonuçlar",
    subtitle: "Uzmanlık ve kararlılıkla başarıya ulaşmak.",
    image: "/images/about-card3.png",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 30,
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

const buttonVariants = {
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
      delay: 0.4,
    },
  },
};

export default function AboutSection() {
  return (
    <section id="hakkimizda" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Heading Block */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Small Label */}
          <span className="text-law-orange font-medium text-lg md:text-2xl tracking-wide">
            Hakkımızda
          </span>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-5 leading-tight">
            Adalete adanmış,
            <br />
            Dürüstlükle hareket eden.
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Lawcase'de, ihtiyaçlarınıza özel uzman hukuki çözümler sunuyoruz.
            Adalet, dürüstlük ve sonuçlara odaklanan deneyimli ekibimiz, her
            adımda yanınızda.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {cardData.map((card) => (
            <motion.div
              key={card.id}
              className="relative rounded-3xl overflow-hidden shadow-lg aspect-[3/4] md:aspect-[4/5] group"
              variants={cardVariants}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${card.image}')`,
                  backgroundColor: "#e5e7eb",
                }}
              />

              {/* Info Card Overlay */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-md max-w-[180px]">
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-full bg-law-orange flex items-center justify-center text-white mb-3">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 text-base mb-1">
                  {card.title}
                </h3>

                {/* Subtitle */}
                <p className="text-gray-500 text-xs leading-relaxed">
                  {card.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="flex justify-center mt-10 md:mt-14"
          variants={buttonVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.a
            href="#iletisim"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-law-orange text-white rounded-full font-medium text-sm sm:text-base md:text-lg hover:bg-law-orange-dark transition-colors duration-200 w-full max-w-xs md:w-auto md:max-w-none"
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
      </div>
    </section>
  );
}
