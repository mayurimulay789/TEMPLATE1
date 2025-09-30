import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bitcoin } from 'lucide-react'

export default function BannerPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-cyan-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            About FinCrypt
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-cyan-300"
          >
            Empowering Your Financial Destiny
          </motion.p>
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-6">
              Transforming Your Crypto Experience
            </h2>
            <p className="mb-6 text-gray-300">
              At FinCrypt, we believe that the future of finance lies in decentralization. As a pioneering force in the crypto finance space, we are committed to creating an innovative platform that empowers users by providing them with the tools they need to take control of their financial destiny. Our journey began with a vision to transform how individuals interact with their digital assets—making it simpler, safer, and more rewarding. Join us as we reshape the financial landscape and pave the way for a new era where individuals hold the keys to their wealth.
            </p>
            <ul className="space-y-4">
              {['Responsive Design', 'Customizable Components', 'Blockchain Integration'].map((feature, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-2"
                >
                  <Bitcoin className="text-cyan-400" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="relative"
          >
            <div className="w-full h-80 bg-black rounded-lg shadow-lg overflow-hidden">
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Bitcoin size={300} className="text-cyan-300 opacity-20" />
              </motion.div>
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
              >
                <img 
                  src="https://demo.artureanec.com/html/cryptoland/demo_4/img/promo-bg.png" 
                  alt="Cryptoland Theme Illustration" 
                  className="w-3/4 h-3/4 object-contain"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to launch your ICO?</h3>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-full transition duration-300">
            Get Started Now
          </button>
        </motion.div>
      </div>
    </div>
  )
}
