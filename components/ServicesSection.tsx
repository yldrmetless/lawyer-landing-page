"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    id: 1,
    index: "1/",
    title: "Vergi Hukuku",
    description:
      "Vergi hukuku, gelir vergisi, kurumlar vergisi ve emlak vergisi dahil olmak üzere vergilendirmeyi düzenleyen mevzuatı ele alır. Yasal gerekliliklere uyulmasını sağlarken, bireylerin ve işletmelerin vergi yükümlülüklerini etkin bir şekilde yönetmelerine yardımcı olur.",
    image: "/images/s-card1.png",
  },
  {
    id: 2,
    index: "2/",
    title: "Aile Hukuku",
    description:
      "Aile hukuku, evlilik, boşanma, çocuk velayeti, evlat edinme ve vesayet gibi aile ilişkilerini ilgilendiren hukuki konulara odaklanır. Tüm aile üyelerinin hak ve çıkarlarını korurken anlaşmazlıkları çözmeyi amaçlar.",
    image: "/images/s-card2.png",
  },
  {
    id: 3,
    index: "3/",
    title: "Gayrimenkul Hukuku",
    description:
      "Gayrimenkul Hukuku, arazi ve mülklerin alım, satım ve kullanımını düzenler. İşlemler, imar, kiralamalar ve mülkiyet anlaşmazlıklarını kapsar, yasalara uygunluğu sağlar ve sahiplerin ve alıcıların haklarını korur.",
    image: "/images/s-card3.png",
  },
  {
    id: 4,
    index: "4/",
    title: "İş Hukuku",
    description:
      "İş Hukuku, işverenler ve çalışanlar arasındaki ilişkiyi düzenler ve ücretler, işyeri güvenliği, ayrımcılık ve sosyal haklar gibi alanları kapsar. İşyerinde adil muameleyi sağlar ve her iki tarafın haklarını korur.",
    image: "/images/s-card4.png",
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

export default function ServicesSection() {
  return (
    <motion.section
      id="hizmetlerimiz"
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
            Hizmetler
          </span>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
            Hizmetlerimizi Keşfedin
          </h2>
        </div>

        {/* Service Cards */}
        <motion.div
          className="space-y-4 md:space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="bg-white rounded-2xl md:rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
              variants={cardVariants}
            >
              {/* Desktop Layout */}
              <div className="hidden md:flex items-center gap-6 p-5">
                {/* Image */}
                <div className="relative w-44 h-32 flex-shrink-0 rounded-2xl overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text Content */}
                <div className="flex-1 min-w-0">
                  {/* Index */}
                  <span className="text-law-orange font-medium text-sm">
                    {service.index}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mt-1 mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Arrow Button */}
                <motion.button
                  className="w-12 h-12 rounded-full bg-law-orange flex items-center justify-center text-white flex-shrink-0 hover:bg-law-orange-dark transition-colors duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`${service.title} detayları`}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18l6-6-6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
              </div>

              {/* Mobile Layout */}
              <div className="md:hidden">
                {/* Image */}
                <div className="relative w-full h-56">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text Content */}
                <div className="p-5">
                  {/* Index */}
                  <span className="text-law-orange font-medium text-sm">
                    {service.index}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mt-1 mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Arrow Button */}
                  <motion.button
                    className="w-10 h-10 rounded-full bg-law-orange flex items-center justify-center text-white hover:bg-law-orange-dark transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`${service.title} detayları`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <div className="flex justify-center mt-10 md:mt-14">
          <motion.a
            href="#hizmetler"
            className="inline-flex items-center justify-center px-10 py-3.5 bg-law-orange text-white rounded-full font-medium text-base hover:bg-law-orange-dark transition-colors duration-200 w-full max-w-xs md:w-auto md:max-w-none"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 8px 25px rgba(232, 168, 124, 0.4)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            Tüm Hizmetler
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
}

