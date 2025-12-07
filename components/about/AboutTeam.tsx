"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const teamMembers = [
  {
    name: "Wade Warren",
    role: "Founder & CEO",
    image: "/images/team-1.png",
  },
  {
    name: "Jane Cooper",
    role: "Legal Consultant",
    image: "/images/team-2.png",
  },
  {
    name: "Esther Howard",
    role: "Criminal Lawyer",
    image: "/images/team-3.png",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function AboutTeam() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? teamMembers.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === teamMembers.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-law-orange font-extrabold text-xl md:text-2xl mb-2">
            Ekibimiz
          </p>
          <h2 className="text-gray-900 font-extrabold text-3xl md:text-4xl lg:text-5xl leading-tight">
            Takım Çalışmasıyla Mükemmellik
          </h2>
        </motion.div>

        {/* Desktop Grid */}
        <motion.div
          className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.name}
              className="group"
              variants={itemVariants}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-extrabold text-xl lg:text-2xl">
                    {member.name}
                  </h3>
                  <p className="text-gray-500 text-sm lg:text-base">
                    {member.role}
                  </p>
                </div>
                {/* Social Icons */}
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-[#FDF5F0] flex items-center justify-center text-law-orange hover:bg-law-orange hover:text-white transition-colors">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2V9zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-[#FDF5F0] flex items-center justify-center text-law-orange hover:bg-law-orange hover:text-white transition-colors">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Slider */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="group"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] mb-4 max-w-[325px] mx-auto">
                <Image
                  src={teamMembers[activeIndex].image}
                  alt={teamMembers[activeIndex].name}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
              <div className="text-center">
                <h3 className="text-gray-900 font-extrabold text-2xl">
                  {teamMembers[activeIndex].name}
                </h3>
                <p className="text-gray-500 text-base">
                  {teamMembers[activeIndex].role}
                </p>
                {/* Social Icons */}
                <div className="flex justify-center gap-2 mt-4">
                  <button className="w-9 h-9 rounded-full bg-[#FDF5F0] flex items-center justify-center text-law-orange">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2V9zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    </svg>
                  </button>
                  <button className="w-9 h-9 rounded-full bg-[#FDF5F0] flex items-center justify-center text-law-orange">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-full bg-law-orange flex items-center justify-center text-white hover:bg-law-orange-dark transition-colors"
              aria-label="Previous team member"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-full bg-law-orange flex items-center justify-center text-white hover:bg-law-orange-dark transition-colors"
              aria-label="Next team member"
            >
              <svg
                width="16"
                height="16"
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
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

