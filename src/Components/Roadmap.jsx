"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Pencil, Cog, Globe, BarChart2, Smartphone, Diamond } from 'lucide-react'

const roadmapData = [
  {
    quarter: "Phase 1: Presale & Platform Launch",
    icon: Pencil,
    title: "Presale & Platform Launch",
    items: [
      "Launch presale of FICC tokens",
      "Establish partnerships with major crypto exchanges",
      "Develop core staking and swapping features"
    ]
  },
  {
    quarter: "Phase 2: Feature Rollout",
    icon: Cog,
    title: "Feature Rollout",
    items: [
      "Release borrowing/lending services",
      "Launch AI-driven investment tools and NFT-backed loans",
      "Expand P2P trading capabilities"
    ]
  },
  {
    quarter: "Phase 3: Global Expansion & Cross-Chain Compatibility",
    icon: Globe,
    title: "Global Expansion",
    items: [
      "Launch cross-chain asset compatibility",
      "Develop DeFi insurance and governance mechanisms through DAO",
      "Introduce yield farming and flash loans"
    ]
  },
  {
    quarter: "Phase 4: Full Platform Deployment & Community Growth",
    icon: BarChart2,
    title: "Full Platform Deployment",
    items: [
      "Launch full community rewards program",
      "Expand global user base through strategic marketing",
      "Continuously upgrade platform security and usability"
    ]
  },
]

const RoadmapItem = ({ data, index }) => {
  const isEven = index % 2 === 0
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex ${isEven ? 'flex-row' : 'flex-row-reverse'} items-center w-full mb-8`}
    >
      <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'text-left pl-8'}`}>
        <h3 className="text-xl font-bold text-cyan-400 mb-2">{data.title}</h3>
        <ul className="list-none">
          {data.items.map((item, idx) => (
            <li key={idx} className="text-sm text-gray-300 mb-1">{item}</li>
          ))}
        </ul>
      </div>
      <div className="w-2/12 flex justify-center">
        <div className="w-12 h-12 rounded-full bg-cyan-900 flex items-center justify-center">
          <data.icon className="w-6 h-6 text-cyan-400" />
        </div>
      </div>
      <div className={`w-5/12 ${isEven ? 'text-left pl-8' : 'text-right pr-8'}`}>
        <span className="text-lg font-semibold text-cyan-400">{data.quarter}</span>
      </div>
    </motion.div>
  )
}

export default function CryptoRoadmap() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#10214b' }}>
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Roadmap</h2>
          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-cyan-400"></div>
            
            {/* Roadmap Items */}
            {roadmapData.map((item, index) => (
              <RoadmapItem key={index} data={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
