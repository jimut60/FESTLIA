import React, { useState } from 'react';
import { Menu, X, Activity, Volume2, VolumeX } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  isMusicPlaying: boolean;
  toggleMusic: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isMusicPlaying, toggleMusic }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Events', path: '/#events' },
    { name: 'Schedule', path: '/#schedule' },
    { name: 'Contact', path: '/#contact' },
  ];

  const isHome = location.pathname === '/';

  const handleScroll = (id: string) => {
    setIsOpen(false);
    if (!isHome) return; 
    
    // Remove the # from the id for getElementById
    const elementId = id.replace('/#', '');
    if (elementId === '') {
       window.scrollTo({ top: 0, behavior: 'smooth' });
       return;
    }
    
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-40 bg-dark-900/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 bg-gradient-to-br from-neon-cyan to-neon-blue rounded-lg flex items-center justify-center">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="font-orbitron font-bold text-xl tracking-wider text-white">
              DMGMCH <span className="text-neon-cyan">FESTLIA</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <React.Fragment key={link.name}>
                 {link.path.startsWith('/#') ? (
                    isHome ? (
                         <button
                            onClick={() => handleScroll(link.path)}
                            className="text-gray-300 hover:text-neon-cyan transition-colors text-sm font-medium uppercase tracking-wide"
                        >
                            {link.name}
                        </button>
                    ) : (
                        <Link 
                            to={link.path}
                            className="text-gray-300 hover:text-neon-cyan transition-colors text-sm font-medium uppercase tracking-wide"
                        >
                             {link.name}
                        </Link>
                    )
                 ) : (
                    <Link
                        to={link.path}
                        className="text-gray-300 hover:text-neon-cyan transition-colors text-sm font-medium uppercase tracking-wide"
                    >
                        {link.name}
                    </Link>
                 )}
              </React.Fragment>
            ))}
            
            <Link 
              to="/register" 
              className="px-4 py-2 bg-neon-violet/20 border border-neon-violet/50 text-neon-violet hover:bg-neon-violet hover:text-white transition-all duration-300 rounded text-sm font-bold uppercase"
            >
              Register
            </Link>
            
             <Link 
              to="/gallery" 
              className="px-4 py-2 hover:text-neon-green transition-colors text-sm font-bold uppercase"
            >
              Gallery
            </Link>

            <button 
              onClick={toggleMusic}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              {isMusicPlaying ? <Volume2 className="text-neon-green w-5 h-5" /> : <VolumeX className="text-gray-400 w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
             <button 
              onClick={toggleMusic}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              {isMusicPlaying ? <Volume2 className="text-neon-green w-5 h-5" /> : <VolumeX className="text-gray-400 w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-900 border-b border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScroll(link.path)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md"
                >
                  {link.name}
                </button>
              ))}
               <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-neon-violet hover:bg-white/5 rounded-md"
                >
                  Register Now
                </Link>
                <Link
                  to="/gallery"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-neon-green hover:bg-white/5 rounded-md"
                >
                  Gallery
                </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;