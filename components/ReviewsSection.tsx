"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const reviews = [
  {
    id: 1,
    name: "Kemroon W.",
    date: "29 Kasım 2025",
    image: "/images/person-1.png",
    text: "Son derece profesyonel ve ilgili bir ekip. Davam sürecinde her aşamada beni bilgilendirdiler, hiçbir sorum cevapsız kalmadı. Özellikle Mete Han Bey'in yaklaşımı ve stratejisi sayesinde beklediğimden çok daha hızlı sonuç aldık. Kesinlikle tavsiye ederim.",
  },
  {
    id: 2,
    name: "Emma Carter",
    date: "29 Kasım 2025",
    image: "/images/person-2.png",
    text: "Hukuki konuda danışmanlık aldım, sürece çok hâkim olduklarını hissettirdiler. Ofis ortamı da oldukça düzenli ve güven vericiydi. Yoğun oldukları için zaman zaman geri dönüşler biraz gecikebiliyor ama aldığım hizmetten genel olarak memnun kaldım.",
  },
  {
    id: 3,
    name: "Ethan Clark",
    date: "29 Kasım 2025",
    image: "/images/person-3.png",
    text: "Aile hukuku konusunda uzman ararken tavsiye üzerine başvurdum ve gerçekten memnun kaldım. Hem güler yüzlü hem de çözüm odaklı çalışıyorlar. Süreci en şeffaf şekilde anlattılar ve her detayı benimle paylaştılar. Gönül rahatlığıyla tercih edilebilir.",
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

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
  }),
};

// Star component
const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill={filled ? "#e8a87c" : "none"}
    stroke="#e8a87c"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// Google Icon component
const GoogleIcon = () => (
  <div className="w-6 h-6 flex items-center justify-center">
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  </div>
);

// Review Card component
const ReviewCard = ({ review }: { review: (typeof reviews)[0] }) => (
  <div className="bg-[#F7F7F7] rounded-3xl px-6 py-5 h-full">
    {/* Header: Avatar + Name + Google Icon */}
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={review.image}
            alt={review.name}
            fill
            className="object-cover"
          />
        </div>
        {/* Name & Date */}
        <div>
          <h4 className="font-bold text-gray-900 text-sm">{review.name}</h4>
          <p className="text-xs text-gray-500">{review.date}</p>
        </div>
      </div>
      {/* Google Icon */}
      <GoogleIcon />
    </div>

    {/* Stars */}
    <div className="flex gap-0.5 mb-3">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} filled />
      ))}
    </div>

    {/* Review Text */}
    <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
  </div>
);

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.section
      className="py-16 md:py-20 bg-white"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Heading Block */}
        <div className="text-center mb-6 md:mb-8">
          {/* Small Label */}
          <span className="text-law-orange font-medium text-lg md:text-2xl tracking-wide">
            Yorumlar
          </span>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
            <span className="md:hidden">Müvekkil Yorumları</span>
            <span className="hidden md:inline">Müvekkil Yorumları</span>
          </h2>
        </div>

        {/* Rating Block */}
        <div className="flex flex-col items-center md:items-start mb-8 md:mb-10">
          <div className="flex items-center gap-2">
            {/* Rating Number */}
            <span className="text-4xl md:text-5xl font-bold text-gray-900">
              4.9
            </span>
            {/* Stars */}
            <div className="flex gap-0.5">
              {[1, 2, 3, 4].map((star) => (
                <Star key={star} filled />
              ))}
              <Star filled={false} />
            </div>
          </div>
          {/* Review Count */}
          <p className="text-sm text-gray-500 mt-1">(189 Yorum)</p>
        </div>

        {/* Desktop: Review Cards Grid */}
        <motion.div
          className="hidden md:grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {reviews.map((review) => (
            <motion.div key={review.id} variants={cardVariants}>
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile: Single Card Slider */}
        <div className="md:hidden">
          <div className="relative max-w-md mx-auto overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <ReviewCard review={reviews[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-8 mt-6">
            <button
              onClick={handlePrev}
              className="w-10 h-10 flex items-center justify-center text-law-orange hover:text-law-orange-dark transition-colors"
              aria-label="Previous review"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 flex items-center justify-center text-law-orange hover:text-law-orange-dark transition-colors"
              aria-label="Next review"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-10 md:mt-14">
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

