import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from 'antd';
import { Menu } from 'lucide-react';
import { Link, Element } from 'react-scroll';
import About from './About';
import Feature from './Feature';
import Roadmap from './Roadmap';
import HeroSection from './HeroSection';
import BannerPage from './BannerPage';
import Footer from './Footer';
import Tokenomics from './Tokenomics';
import FAQ from './FAQ';
import Particles from 'react-tsparticles'; // Import particles component

export default function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(false);

  // Function to handle scroll event
  const handleScroll = () => {
    if (window.scrollY > 50) {
      setIsNavbarVisible(true);
    } else {
      setIsNavbarVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-hidden text-white bg-gradient-to-b from-black to-green-800 relative">
      <Particles
        options={{
          particles: {
            number: {
              value: 100,
              density: {
                enable: true,
                value_area: 800,
              },
            },
            size: {
              value: 3,
            },
            move: {
              enable: true,
              speed: 1,
              direction: "none",
              random: false,
              straight: false,
              out_mode: "out",
              bounce: false,
              attract: {
                enable: false,
              },
            },
            opacity: {
              value: 0.5,
              random: false,
              anim: {
                enable: false,
                speed: 1,
                opacity_min: 0.1,
                sync: false,
              },
            },
          },
          interactivity: {
            detect_on: "canvas",
            events: {
              onHover: {
                enable: true,
                mode: "repulse",
              },
              resize: true,
            },
            modes: {
              bubble: {
                distance: 400,
                duration: 2,
                opacity: 8,
                size: 40,
              },
              push: {
                particles_nb: 4,
              },
              repulse: {
                distance: 200,
                duration: 2,
              },
            },
          },
        }}
        style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 0 }} // Set particles to cover the whole area
      />

      <header className={`container px-6 mx-auto py-9 ${isNavbarVisible ? 'fixed top-0 left-0 w-full z-10 bg-black transition-all duration-300' : 'bg-transparent'} `}>
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <motion.div
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-8 h-8 bg-gradient-to-br from-[#7720E2] to-[#BD56B1] rounded-full"
            />
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#7720E2] to-[#BD56B1]"
            >
              FinCrypt
            </motion.span>
          </div>
          <div className="hidden space-x-6 md:flex">
            {['Home', 'Featured', 'Roadmap', 'About', 'Contact Us'].map((item) => (
              <Link
                key={item}
                to={item.toLowerCase().replace(' ', '')}
                smooth={true}
                duration={500}
                offset={-70}
                className="hover:text-[#BD56B1] transition-colors cursor-pointer"
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="items-center hidden space-x-4 md:flex">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <Button
                type="primary"
                className="bg-gradient-to-br from-[#7720E2] to-[#BD56B1] text-white hover:opacity-90"
              >
                Connect Wallet
              </Button>
            </motion.div>
          </div>
          <div className="md:hidden">
            <Button
              type="text"
              icon={<Menu color="white" />}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
          </div>
        </nav>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 bg-[#1E1B3A] p-4 rounded-lg"
          >
            {['Home', 'Featured', 'Roadmap', 'About', 'Contact Us'].map((item) => (
              <Link
                key={item}
                to={item.toLowerCase().replace(' ', '')}
                smooth={true}
                duration={500}
                offset={-70}
                className="block py-2 hover:text-[#BD56B1] transition-colors cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </motion.div>
        )}
      </header>

      <main className="container px-4 py-8 mx-auto space-y-16 z-10 relative">
        <Element name="home">
          <HeroSection />
          <BannerPage />
        </Element>

        <Element name="featured">
          <Feature />
        </Element>

        <Element name="roadmap">
          <Roadmap />
        </Element>

        <Element name="about">
          <About />
        </Element>
        <Element name="about">
          <Tokenomics />
        </Element>
        <Element name="about">
          <FAQ />
        </Element>

        <Element name="contactus">
          <section className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Contact Us</h2>
              <p className="mt-4 text-lg">Feel free to reach out to us at contact@cryptonova.com</p>
            </div>
          </section>
        </Element>
      </main>
      <Footer />
    </div>
  );
}
