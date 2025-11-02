/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Facebook, Github, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: <Twitter size={18} />, href: "#", label: "Twitter" },
    { icon: <Facebook size={18} />, href: "#", label: "Facebook" },
    { icon: <Instagram size={18} />, href: "#", label: "Instagram" },
    { icon: <Github size={18} />, href: "#", label: "GitHub" },
  ];

  const footerLinks = [
    { text: "About", href: "/about" },
    { text: "Features", href: "/features" },
    { text: "Pricing", href: "/pricing" },
    { text: "Support", href: "/support" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 text-gray-600 font-sans pt-8 pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-gray-200">
          <div className="flex items-center">
            <span className="text-red-500 font-bold text-xl mr-2">/</span>
            <span className="font-bold text-xl tracking-wide">HIRELENS</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                whileHover={{ color: "#ef4444" }}
                className="text-sm transition-colors hover:text-gray-900"
              >
                {link.text}
              </motion.a>
            ))}
          </nav>

          <div className="flex space-x-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                whileHover={{ scale: 1.1, color: "#111827" }}
                className="text-gray-400 hover:text-gray-800 transition-colors"
                aria-label={`Follow us on ${link.label}`}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 text-xs text-gray-500">
          <p className="mb-2 sm:mb-0">
            © {new Date().getFullYear()} HireLens. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a
              href="/privacy"
              className="hover:text-gray-800 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-gray-800 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/security"
              className="hover:text-gray-800 transition-colors"
            >
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;