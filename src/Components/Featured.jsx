import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const mediaData = [
  {
    source: "CoinTelegraph",
    logo: "/placeholder.svg?height=30&width=30",
    title: "CryptoNova raises $10M in Series A funding round",
    date: "2024-03-15",
    gradient: "from-purple-600 to-blue-500",
  },
  {
    source: "CryptoInsider",
    logo: "/placeholder.svg?height=30&width=30",
    title: "CryptoNova's AI-powered trading algorithm outperforms market",
    date: "2024-03-10",
    gradient: "from-green-400 to-cyan-500",
  },
  {
    source: "BlockchainToday",
    logo: "/placeholder.svg?height=30&width=30",
    title: "CryptoNova launches innovative DeFi lending platform",
    date: "2024-03-05",
    gradient: "from-pink-500 to-orange-400",
  },
  {
    source: "CoinCodex",
    logo: "/placeholder.svg?height=30&width=30",
    title: "CryptoNova token surges 200% following major exchange listing",
    date: "2024-02-28",
    gradient: "from-yellow-400 to-red-500",
  },
];

const useAutoSlide = (length, interval = 5000) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % length);
    }, interval);

    return () => clearInterval(timer);
  }, [length, interval]);

  return [index, setIndex];
};

export default function CryptoMediaSlider() {
  const [currentIndex, setCurrentIndex] = useAutoSlide(mediaData.length, 5000);

  const handlePrev = useCallback(() => {
    setCurrentIndex((current) => (current - 1 + mediaData.length) % mediaData.length);
  }, [setCurrentIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((current) => (current + 1) % mediaData.length);
  }, [setCurrentIndex]);

  return (
    <div className="px-4 py-16 bg-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Media Spotlight
            </span>
          </h2>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={handlePrev}
              className="p-2 text-gray-300 bg-gray-700 border-gray-700 rounded-full hover:bg-gray-600"
            >
              <ChevronLeft className="w-6 h-6 text-blue-300" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-2 text-gray-300 bg-gray-700 border-gray-700 rounded-full hover:bg-gray-600"
            >
              <ChevronRight className="w-6 h-6 text-blue-300" />
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {[0, 1, 2].map((offset) => {
                const index = (currentIndex + offset) % mediaData.length;
                const item = mediaData[index];
                return (
                  <motion.div
                    key={index}
                    className={`bg-gradient-to-br ${item.gradient} rounded-2xl p-1 transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl`}
                  >
                    <div className="flex flex-col justify-between h-full p-6 bg-gray-800 rounded-xl shadow-lg">
                      <div>
                        <div className="flex items-center mb-4">
                          <img src={item.logo} alt={item.source} className="w-8 h-8 mr-2 rounded-full" />
                          <span className="font-semibold text-gray-300">{item.source}</span>
                        </div>
                        <h3 className="mb-4 text-xl font-bold text-white">{item.title}</h3>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">{item.date}</span>
                        <a href="#" className="flex items-center text-blue-400 transition-colors duration-200 hover:text-blue-300">
                          Read more
                          <ChevronRight className="w-4 h-4 ml-1 text-blue-300" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
