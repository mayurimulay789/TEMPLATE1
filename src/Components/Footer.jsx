import React from 'react';
import { FaTwitter, FaTelegramPlane, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo Section */}
          <motion.div
            className="mb-6 md:mb-0"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7720E2] to-[#BD56B1]">
              CryptoNova
            </h1>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            className="flex flex-col md:flex-row md:space-x-10 mb-6 md:mb-0"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {['Home', 'About', 'Roadmap', 'Featured', 'Contact Us'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-[#BD56B1] transition-colors cursor-pointer"
              >
                {item}
              </a>
            ))}
          </motion.div>

          {/* Social Media Icons */}
          <motion.div
            className="flex space-x-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#BD56B1]">
              <FaTwitter size={24} />
            </a>
            <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="hover:text-[#BD56B1]">
              <FaTelegramPlane size={24} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#BD56B1]">
              <FaFacebookF size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#BD56B1]">
              <FaInstagram size={24} />
            </a>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-sm">
            &copy; {new Date().getFullYear()} CryptoNova. All Rights Reserved.
          </p>
          <p className="text-sm">
            <a href="/privacy" className="hover:text-[#BD56B1]">Privacy Policy</a> | <a href="/terms" className="hover:text-[#BD56B1]">Terms of Service</a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
