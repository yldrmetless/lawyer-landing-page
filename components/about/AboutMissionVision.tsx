"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const cards = [
  {
    title: "Vizyonumuz",
    description:
      "Dürüstlük ve müşteri odaklı bir yaklaşımla olağanüstü hukuk hizmetleri sunarak, müşterilerimiz için en iyi sonuçları sağlamak.",
    image: "/images/vision.png",
  },
  {
    title: "Misyonumuz",
    description:
      "Mükemmellik, yenilikçilik ve adalete olan sarsılmaz bağlılığıyla tanınan, güvenilir bir hukuk ortağı olmak.",
    image: "/images/mission.png",
  },
];

export default function AboutMissionVision() {
  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="relative rounded-3xl overflow-hidden h-[370px] md:h-[450px] lg:h-[550px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: index * 0.15,
              }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Background Image */}
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/50" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-white font-extrabold text-2xl md:text-3xl lg:text-4xl mb-3">
                  {card.title}
                </h3>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

