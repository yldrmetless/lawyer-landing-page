"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function AboutIntro() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Orange Label */}
            <p className="text-law-orange font-extrabold text-xl md:text-[30px] mb-3">
              Hakkımızda
            </p>

            {/* Main Heading */}
            <h2 className="text-gray-900 font-extrabold text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              Uzmanlık ile
              <br />
              Adaleti Güçlendirmek
            </h2>

            {/* Description */}
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
              LawCase Hukuk Bürosu olarak, dürüstlük ve titizlikle olağanüstü
              hukuk hizmetleri sunmaya kararlıyız. Deneyimli ekibimiz, çok
              çeşitli hukuk alanlarında uzmanlaşmış olup, ihtiyaçlarınıza göre
              özelleştirilmiş çözümler sunmaktadır.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8">
              İster karmaşık uyuşmazlıkları çözmek ister stratejik danışmanlık
              sunmak olsun, haklarınızı korumak ve mümkün olan en iyi sonuçları
              elde etmek için çaba gösteriyoruz.
            </p>

            {/* CTA Button */}
            <motion.div
              whileHover={{
                scale: 1.03,
                boxShadow: "0 4px 20px rgba(232, 168, 124, 0.4)",
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <Link
                href="/#iletisim"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-law-orange text-white rounded-full font-bold text-sm md:text-base hover:bg-law-orange-dark transition-colors duration-200"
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

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="relative w-full aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-intro.png"
                alt="LawCase Team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

