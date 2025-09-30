'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  const faqItems = [
    { question: "What is CryptoChain?", answer: "CryptoChain is a next-generation blockchain platform designed for high-speed transactions, enhanced security, and scalability." },
    { question: "How do I buy CryptoChain tokens?", answer: "You can purchase CryptoChain tokens through our official website or partnered cryptocurrency exchanges. Always ensure you're using official channels to avoid scams." },
    { question: "What makes CryptoChain different from other cryptocurrencies?", answer: "CryptoChain offers faster transaction speeds, lower fees, and improved scalability compared to many existing cryptocurrencies. We also focus on user-friendly interfaces and robust developer tools." },
    { question: "Is CryptoChain environmentally friendly?", answer: "Yes, CryptoChain uses a Proof-of-Stake consensus mechanism, which is significantly more energy-efficient than traditional Proof-of-Work systems used by some other cryptocurrencies." },
    { question: "Can I develop applications on CryptoChain?", answer: "CryptoChain provides comprehensive developer tools and documentation to help you build decentralized applications (dApps) on our blockchain." },
    { question: "How secure is CryptoChain?", answer: "CryptoChain employs state-of-the-art cryptographic algorithms and security measures to ensure the safety of transactions and user assets. We also regularly undergo security audits by third-party experts." },
  ]

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.h1 
        className="text-4xl font-bold mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Frequently Asked Questions
      </motion.h1>
      <div className="max-w-3xl mx-auto">
        {faqItems.map((item, index) => (
          <motion.div 
            key={index}
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <button
              className="flex justify-between items-center w-full text-left p-4 bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            >
              <span className="font-semibold">{item.question}</span>
              <ChevronDown className={`transform transition-transform ${activeIndex === index ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-700 p-4 rounded-b-lg"
                >
                  {item.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
