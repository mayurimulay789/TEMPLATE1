import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaChevronDown, FaCoins, FaRedo, FaBrain, FaPiggyBank, FaImage,
  FaBolt, FaChartBar, FaShieldAlt, FaUsers, FaLayerGroup, FaSeedling,
  FaTint, FaVoteYea, FaUmbrella
} from 'react-icons/fa';

// Define an array of features with icons, titles, descriptions, and detailed lists
const features = [
  {
    icon: FaCoins,
    title: 'Staking',
    description: 'Lock your crypto assets for high yields with flexible options.',
    details: [
      'Fixed-term plans (1 month to 1 year)',
      'Flexible staking for liquidity',
      'Higher yields with FinCrypt tokens (FICC)'
    ]
  },
  {
    icon: FaRedo,
    title: 'Crypto Swap',
    description: 'Seamlessly exchange between cryptocurrencies.',
    details: [
      'Low fees and competitive rates',
      'Wide range of supported cryptocurrencies',
      'Instant swaps with no slippage'
    ]
  },
  {
    icon: FaBrain,
    title: 'AI-Driven Strategies',
    description: 'Optimize investments with AI assistance for higher returns.',
    details: [
      'Machine learning algorithms for market analysis',
      'Personalized investment recommendations',
      'Real-time portfolio optimization'
    ]
  },
  {
    icon: FaPiggyBank,
    title: 'Borrowing and Lending',
    description: 'Access crypto-backed loans or earn passive income by lending.',
    details: [
      'Use crypto or NFTs as collateral',
      'Competitive interest rates for borrowers',
      'Earn interest on idle assets as a lender'
    ]
  },
  {
    icon: FaImage,
    title: 'NFT-backed Loans',
    description: 'Use your NFTs as collateral for loans.',
    details: [
      'Unlock the value of your digital assets',
      'Fair valuation of NFTs',
      'Flexible loan terms'
    ]
  },
  {
    icon: FaBolt,
    title: 'Flash Loans',
    description: 'Instant, collateral-free loans for developers and traders.',
    details: [
      'Execute complex arbitrage strategies',
      'No collateral required',
      'Loan and repayment in a single transaction'
    ]
  },
  {
    icon: FaChartBar,
    title: 'Dual Investment',
    description: 'Generate returns even in volatile market conditions.',
    details: [
      'Combine two investment strategies',
      'Mitigate risk in unpredictable markets',
      'Potential for higher yields'
    ]
  },
  {
    icon: FaShieldAlt,
    title: 'Blockchain Identity',
    description: 'Secure verification to prevent fraud and scams.',
    details: [
      'DID (Decentralized Identifiers) integration',
      'VC (Verifiable Credentials) for enhanced security',
      'Detection and suspension of fraudulent accounts'
    ]
  },
  {
    icon: FaUsers,
    title: 'P2P Trading',
    description: 'Buy and sell crypto in local currencies with secure verification.',
    details: [
      'Trade directly with other users',
      'Support for multiple local currencies',
      'Blockchain identity verification for secure transactions'
    ]
  },
  {
    icon: FaLayerGroup,
    title: 'Cross-Chain Compatibility',
    description: 'Multi-chain support for DeFi operations.',
    details: [
      'Seamless integration with multiple blockchain networks',
      'Unified interface for cross-chain transactions',
      'Expanded opportunities for staking, trading, and borrowing'
    ]
  },
  {
    icon: FaSeedling,
    title: 'Yield Farming',
    description: 'Maximize returns by participating in multiple DeFi protocols.',
    details: [
      'Access to various yield farming strategies',
      'Automated compounding of rewards',
      'Risk assessment tools for different protocols'
    ]
  },
  {
    icon: FaTint,
    title: 'Liquidity Pools',
    description: 'Earn fees by providing liquidity to trading pairs.',
    details: [
      'Contribute to platform liquidity',
      'Earn a share of trading fees',
      'Potential for additional incentives and rewards'
    ]
  },
  {
    icon: FaVoteYea,
    title: 'DAO Governance',
    description: 'Community-driven platform decisions through a DAO.',
    details: [
      'Vote on important platform updates and features',
      'Propose new initiatives',
      'Transparent decision-making process'
    ]
  },
  {
    icon: FaUmbrella,
    title: 'DeFi Insurance',
    description: 'Optional protection for staked assets and investments.',
    details: [
      'Coverage against smart contract vulnerabilities',
      'Protection from market volatility',
      'Customizable insurance plans'
    ]
  },
];

// Main component function
export default function Feature() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  // Function to handle card toggle
  const toggleExpansion = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen px-4 py-12 text-white bg-[#122b54]">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-5xl font-extrabold text-center">
          Core Features of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
            FinCrypt
          </span>
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="overflow-hidden transition-all duration-300 bg-white rounded-lg bg-opacity-10 backdrop-blur-lg hover:bg-opacity-20 shadow-lg transform transition-transform duration-500 hover:scale-105"
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => toggleExpansion(index)}
                aria-expanded={expandedIndex === index}
                aria-controls={`feature-details-${index}`}
                role="button"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <motion.div
                      className="w-8 h-8 mr-3 text-gray-400 shadow-lg transition-all duration-300 hover:text-yellow-400 hover:scale-110"
                      whileHover={{ scale: 1.1 }}
                    >
                      <feature.icon />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-200">{feature.title}</h3>
                  </div>
                  <FaChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${expandedIndex === index ? 'transform rotate-180' : ''}`}
                  />
                </div>
                <p className="text-gray-300">{feature.description}</p>
              </div>
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border-t border-white bg-opacity-5 border-opacity-20"
                    id={`feature-details-${index}`}
                  >
                    <ul className="p-6 space-y-2">
                      {feature.details.map((detail, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center"
                        >
                          <div className="w-2 h-2 mr-2 bg-yellow-300 rounded-full" />
                          {detail}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
