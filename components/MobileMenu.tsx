"use client";

import { motion, AnimatePresence } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: "Home", href: "#", isActive: true },
  { label: "About Us", href: "#hakkimizda", isActive: false },
  { label: "Services", href: "#hizmetlerimiz", isActive: false },
  { label: "Blog", href: "#blog", isActive: false },
];

const menuVariants = {
  closed: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

const contentVariants = {
  closed: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
      delay: 0.1,
    },
  },
};

const itemVariants = {
  closed: {
    opacity: 0,
    y: -10,
  },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.08,
      duration: 0.3,
      ease: "easeOut",
    },
  }),
};

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-white"
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
        >
          {/* Header */}
          <motion.div
            className="flex items-center justify-between px-6 h-[72px]"
            variants={contentVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Logo */}
            <a
              href="#"
              className="text-xl font-bold text-gray-900 tracking-tight"
            >
              LOGO
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-law-orange text-white"
              aria-label="Close menu"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 1L15 15M1 15L15 1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </motion.div>

          {/* Menu Items */}
          <div className="flex flex-col items-center justify-center h-[calc(100vh-144px)] gap-6">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`text-xl font-medium transition-colors duration-200 ${
                  item.isActive
                    ? "text-law-orange"
                    : "text-gray-800 hover:text-law-green"
                }`}
                custom={index}
                variants={itemVariants}
                initial="closed"
                animate="open"
              >
                {item.label}
              </motion.a>
            ))}

            {/* CTA Button */}
            <motion.a
              href="#iletisim"
              onClick={onClose}
              className="mt-4 px-10 py-3 bg-law-orange text-white rounded-full font-medium text-lg hover:bg-law-orange-dark transition-colors duration-200"
              custom={menuItems.length}
              variants={itemVariants}
              initial="closed"
              animate="open"
            >
              Contact Us
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

