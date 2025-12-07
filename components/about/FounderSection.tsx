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

export default function FounderSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          {/* LEFT COLUMN - Peach Gradient Card */}
          <motion.div
            className="bg-law-orange rounded-[32px] p-8 lg:p-12 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Top - Avatar and Name */}
            <div className="flex items-center gap-4 mb-8 lg:mb-12">
              {/* Avatar */}
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden flex-shrink-0 relative">
                <Image
                  src="/images/team-1.png"
                  alt="John Canady"
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>

              {/* Name and Title */}
              <div>
                <p className="text-white font-bold text-lg lg:text-xl">
                  John Canady
                </p>
                <p className="text-white/80 text-sm lg:text-base">Kurucu</p>
              </div>
            </div>

            {/* Quote Text */}
            <p className="text-gray-100 text-xl lg:text-2xl font-bold leading-relaxed lg:leading-[1.5] max-w-xl items-end">
              LawCase Hukuk Bürosu olarak, dürüstlük ve titizlikle olağanüstü
              hukuk hizmetleri sunmaya kararlıyız. Deneyimli ekibimiz, çok
              çeşitli hukuk alanlarında uzmanlaşmış olup, ihtiyaçlarınıza uygun
              kişiselleştirilmiş çözümler sunmaktadır.
            </p>
          </motion.div>

          {/* RIGHT COLUMN - Image + Stats */}
          <motion.div
            className="flex flex-col gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Lady Justice Image */}
            <div className="relative rounded-[32px] overflow-hidden aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src="/images/founder-office.png"
                alt="Lady Justice"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.value}
                  className="bg-[#FDF5F0] rounded-[32px] p-6 lg:p-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: 0.3 + index * 0.1,
                  }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  {/* Stat Number */}
                  <p className="text-law-orange text-3xl lg:text-4xl font-bold mb-3">
                    {stat.value}
                  </p>

                  {/* Description */}
                  <p className="text-gray-700 text-sm lg:text-base leading-relaxed">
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
