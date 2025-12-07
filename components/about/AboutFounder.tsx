"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  {
    value: "1993",
    description:
      "1993 yılında kurulan LawCase Hukuk Bürosu'nun kendini işine adamış ekibi, dünya çapında 80'den fazla şehirde faaliyet göstererek dünyanın dört bir yanındaki müşterilerine hizmet vermektedir.",
  },
  {
    value: "2k+",
    description:
      "2000'den fazla dava çözüldü. LawCase Hukuk Bürosu, etkili hukuki çözümler sunma konusunda kanıtlanmış bir geçmişe sahiptir.",
  },
];

export default function AboutFounder() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Founder Image and Quote */}
          <motion.div
            className="relative rounded-3xl overflow-hidden h-[450px] md:h-[550px] lg:h-[637px]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Background Image */}
            <Image
              src="/images/founder-main.png"
              alt="John Canady - Kurucu"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            {/* Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            {/* Founder Info */}
            <div className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-4">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-law-orange flex items-center justify-center overflow-hidden">
                {/* Placeholder icon for avatar */}
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white"
                >
                  <path
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="7"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <p className="text-white font-extrabold text-lg md:text-xl">
                  John Canady
                </p>
                <p className="text-white/80 text-sm md:text-base">Kurucu</p>
              </div>
            </div>

            {/* Quote */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <p className="text-white font-bold text-lg md:text-xl lg:text-2xl leading-relaxed">
                LawCase Hukuk Bürosu olarak, dürüstlük ve titizlikle olağanüstü
                hukuk hizmetleri sunmaya kararlıyız. Deneyimli ekibimiz, çok
                çeşitli hukuk alanlarında uzmanlaşmış olup, ihtiyaçlarınıza
                uygun kişiselleştirilmiş çözümler sunmaktadır.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Stats Cards and Image */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Top Image */}
            <div className="relative rounded-3xl overflow-hidden h-[200px] md:h-[250px] lg:h-[300px]">
              <Image
                src="/images/founder-office.png"
                alt="Office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.value}
                  className="bg-[#FDF5F0] rounded-3xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: 0.3 + index * 0.1,
                  }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <p className="text-law-orange font-bold text-4xl md:text-5xl mb-3">
                    {stat.value}
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {stat.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

