// Component.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

// Registering the chart.js components
ChartJS.register(ArcElement, Tooltip, Legend)

// Data for the token allocation
const tokenAllocation = [
  { name: 'Presale', percentage: 25, amount: 5000000000, color: 'rgba(255, 99, 132, 0.8)' },
  { name: 'Staking', percentage: 12, amount: 2400000000, color: 'rgba(54, 162, 235, 0.8)' },
  { name: 'Marketing', percentage: 17, amount: 3400000000, color: 'rgba(255, 206, 86, 0.8)' },
  { name: 'Project Finance', percentage: 9, amount: 1800000000, color: 'rgba(75, 192, 192, 0.8)' },
  { name: 'Innovation Inventory', percentage: 12, amount: 2400000000, color: 'rgba(153, 102, 255, 0.8)' },
  { name: 'Liquidity', percentage: 10, amount: 2000000000, color: 'rgba(255, 159, 64, 0.8)' },
  { name: 'Reserves', percentage: 15, amount: 3000000000, color: 'rgba(199, 199, 199, 0.8)' },
]

// Chart data configuration
const chartData = {
  labels: tokenAllocation.map(item => item.name),
  datasets: [
    {
      data: tokenAllocation.map(item => item.percentage),
      backgroundColor: tokenAllocation.map(item => item.color),
      borderColor: tokenAllocation.map(item => item.color.replace('0.8', '1')),
      borderWidth: 1,
    },
  ],
}

// The component definition
const Tokenomics = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <div className="min-h-screen px-4 py-12 text-white bg-gradient-to-br from-[#10214b]  to-indigo-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.h1 
          className="mb-12 text-5xl font-extrabold text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          FinCrypt Tokenomics
        </motion.h1>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Pie Chart Section */}
          <motion.div 
            className="p-6 bg-white rounded-lg bg-opacity-10 backdrop-blur-lg"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="mb-6 text-3xl font-bold">Token Allocation</h2>
            <div className="w-full h-96">
              <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </motion.div>

          {/* Token Details Section */}
          <motion.div 
            className="p-6 bg-white rounded-lg bg-opacity-10 backdrop-blur-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="mb-6 text-3xl font-bold">Token Details</h2>
            <div className="space-y-4">
              {tokenAllocation.map((item, index) => (
                <motion.div 
                  key={item.name}
                  className="flex items-center justify-between p-3 transition-colors duration-300 rounded-lg"
                  style={{ backgroundColor: hoveredIndex === index ? item.color : 'rgba(255, 255, 255, 0.1)' }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="font-semibold">{item.name}</span>
                  <span>{item.percentage}% ({item.amount.toLocaleString()} FICC)</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Key Features Section */}
        <motion.div 
          className="p-6 mt-12 bg-white rounded-lg bg-opacity-10 backdrop-blur-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="mb-6 text-3xl font-bold">Key Features</h2>
          <ul className="space-y-4 list-disc list-inside">
            <motion.li whileHover={{ scale: 1.05 }} className="transition-colors duration-300 hover:text-yellow-300">
              FinCrypt Token (FICC): Native utility token with exclusive benefits
            </motion.li>
            <motion.li whileHover={{ scale: 1.05 }} className="transition-colors duration-300 hover:text-yellow-300">
              Token Burn Mechanism: Periodic buyback and burn to maintain scarcity
            </motion.li>
            <motion.li whileHover={{ scale: 1.05 }} className="transition-colors duration-300 hover:text-yellow-300">
              Staking Rewards: 12% rewards over 24 months during ICO
            </motion.li>
          </ul>
        </motion.div>

        {/* Total Supply Section */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <p className="text-2xl font-bold">Total Supply: 20,000,000,000 FICC</p>
        </motion.div>
      </div>
    </div>
  )
}

export default Tokenomics
