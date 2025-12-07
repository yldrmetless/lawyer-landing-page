"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#hizmetlerimiz" },
  { label: "Blog", href: "/#blog" },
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
  const pathname = usePathname();
  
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
            <Link
              href="/"
              onClick={onClose}
              className="text-xl font-bold text-gray-900 tracking-tight"
            >
              LOGO
            </Link>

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
            {menuItems.map((item, index) => {
              const isActive = pathname === item.href || (item.href === "/" && pathname === "/");
              return (
                <motion.div
                  key={item.label}
                  custom={index}
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`text-xl font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-law-orange"
                        : "text-gray-800 hover:text-law-green"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}

            {/* CTA Button */}
            <motion.div
              custom={menuItems.length}
              variants={itemVariants}
              initial="closed"
              animate="open"
            >
              <Link
                href="/#iletisim"
                onClick={onClose}
                className="mt-4 px-10 py-3 bg-law-orange text-white rounded-full font-medium text-lg hover:bg-law-orange-dark transition-colors duration-200 inline-block"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

