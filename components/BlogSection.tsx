"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const blogPosts = [
  {
    id: 1,
    image: "/images/blog-1.png",
    category: "İş",
    title: "Bir Hukuk Bürosu ile Anlaşmadan Önce Sorulması Gereken...",
  },
  {
    id: 2,
    image: "/images/blog-2.png",
    category: "Finans",
    title: "Bir Hukuk Bürosu İşletmenizi Korumaya Nasıl Yardımcı Olabilir?",
  },
  {
    id: 3,
    image: "/images/blog-3.png",
    category: "Vergilendirme",
    title: "Anlaşmazlıkların Çözümünde Hukuk Bürosunun Rolü",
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
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export default function BlogSection() {
  return (
    <motion.section
      id="blog"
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
            Blog
          </span>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
            Bloglarımızı Okuyun
          </h2>
        </div>

        {/* Blog Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              className="cursor-pointer group"
              variants={cardVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {/* Image Container */}
              <div className="relative w-full h-60 md:h-64 rounded-3xl overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text Content */}
              <div className="mt-4">
                {/* Category */}
                <span className="text-law-orange font-medium text-sm md:text-base">
                  {post.category}
                </span>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mt-1 line-clamp-3 group-hover:text-gray-700 transition-colors">
                  {post.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12 md:mt-16">
          <motion.a
            href="#blog"
            className="inline-flex items-center justify-center gap-2 px-10 py-3.5 bg-law-orange text-white rounded-full font-medium text-base hover:bg-law-orange-dark transition-colors duration-200"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 8px 25px rgba(232, 168, 124, 0.4)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            Tüm Gönderiler
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
}

