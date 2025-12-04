"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const menuLinks = [
  { label: "About Us", href: "#hakkimizda" },
  { label: "Services", href: "#hizmetlerimiz" },
  { label: "Contact Us", href: "#iletisim" },
];

const otherPages = [
  { label: "Blog", href: "#blog" },
  { label: "Error 404", href: "/404" },
  { label: "Terms & Conditions", href: "/terms" },
];

const socialLinks = [
  { label: "Linkedin", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X", href: "https://x.com" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Top Area */}
      <div className="max-w-[1100px] mx-auto px-4 md:px-6 pt-10 pb-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Column 1 - Brand */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Lawcase</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our law firm combines
              <br />
              legal expertise with
              <br />
              personalized solutions
            </p>
          </div>

          {/* Column 2 - Menu */}
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-3">Menu</h4>
            <ul className="space-y-2">
              {menuLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Other Pages */}
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-3">
              Other Pages
            </h4>
            <ul className="space-y-2">
              {otherPages.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Follow Us */}
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-3">
              Follow Us
            </h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar - Copyright */}
      <div className="border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
          <p className="text-center text-sm text-gray-600">
            &copy; 2024{" "}
            <span className="text-law-orange font-semibold">Lawcase</span>{" "}
            Template
          </p>
        </div>
      </div>
    </footer>
  );
}

