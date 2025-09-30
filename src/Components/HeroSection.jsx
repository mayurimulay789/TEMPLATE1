'use client'

import { useState } from 'react'
import { PlayCircleOutlined, FileTextOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd'

export default function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <div className="min-h-screen bg-purple-900 text-white relative overflow-hidden">
      {/* Geometric background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://demo.artureanec.com/html/cryptoland/demo_4/img/promo-bg.png"
          alt="Geometric background"
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col lg:flex-row items-start justify-between">
        {/* Left column */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Cryptoland is ICO
            <span className="block text-2xl md:text-3xl text-teal-300 mt-2">for the cryptocurrency business</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-xl">
            Spend real fights effective anything extra by leading. Mouthwatering leading how real formula also locked-in have can mountain thought. Jumbo plus shine sale.
          </p>
          <div className="flex space-x-4">
            <Button type="default" className="text-white border-white hover:bg-white hover:text-purple-900">
              <FileTextOutlined className="mr-2" />
              Smart Contract
            </Button>
            <Button
              type="default"
              onClick={() => setIsVideoOpen(true)}
              className="text-white border-white hover:bg-white hover:text-purple-900"
            >
              <PlayCircleOutlined className="mr-2" />
              How to buy Tokens
            </Button>
            <Modal
              title="How to buy Tokens"
              visible={isVideoOpen}
              footer={null}
              onCancel={() => setIsVideoOpen(false)}
            >
              <iframe
                width="100%"
                height="315"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="How to buy Tokens"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </Modal>
          </div>
          <div className="flex space-x-4">
            <Button type="default" className="bg-white text-purple-900 hover:bg-gray-200">
              WhitePappers
            </Button>
            <Button type="default" className="bg-purple-700 text-white hover:bg-purple-600">
              Onepager
            </Button>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:w-1/2 mt-12 lg:mt-0 space-y-6 bg-purple-800 bg-opacity-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold">Cryptoland ICO ends:</h2>
          <div className="text-3xl font-bold">Total raised: 1.864.866$</div>
          <div className="text-sm text-gray-300">EXPIRED</div>
          <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div className="bg-gradient-to-r from-teal-400 via-teal-500 to-green-500 h-2.5 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <div className="flex justify-between text-sm">
            <span>700K</span>
            <span>1.5M</span>
            <span>3M</span>
          </div>
          <div className="text-sm text-gray-300">SOFT CAP</div>
          <div className="text-lg">Fixed token edition 8.000.000 BITS</div>
          <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3">
            Buy Tokens 47% Off
          </Button>
          <div className="flex justify-between items-center mt-4">
            {['Visa', 'Mastercard', 'Bitcoin', 'PayPal'].map((method) => (
              <img key={method} src="/placeholder.svg" alt={method} width={40} height={25} />
            ))}
          </div>
        </div>
      </div>

      {/* Curved bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path fill="#4B0082" fillOpacity="1" d="M0,96L1440,224L1440,320L0,320Z"></path>
        </svg>
      </div>
    </div>
  )
}
