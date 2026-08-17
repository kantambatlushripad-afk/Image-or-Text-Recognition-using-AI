import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X, Sun, Moon, Eye } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onStartRecognition: () => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onStartRecognition,
  isDark,
  setIsDark,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'recognition', label: 'Recognition' },
    { id: 'ocr', label: 'OCR' },
    { id: 'detect', label: 'Object Detection' },
    { id: 'lab', label: 'Image Lab' },
    { id: 'history', label: 'History' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'docs', label: 'Documentation' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    
    // Smooth scroll to section if matching ID exists
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-md border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LEFT: VisionPro Aperture Eye Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 text-white group focus:outline-none"
        >
          <div className="relative w-8 h-8 rounded-full border-2 border-white flex items-center justify-center transition-transform group-hover:scale-105 group-hover:border-accent">
            <div className="w-2.5 h-2.5 rounded-full bg-white transition-colors group-hover:bg-accent" />
            <Eye className="absolute w-4 h-4 text-white/0 group-hover:text-accent/30 transition-all" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">
            VisionPro
          </span>
        </button>

        {/* CENTER: Rounded Pill Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-1 px-4 py-1.5 rounded-full bg-white/5 border border-white/18 backdrop-blur-xl">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-black bg-white shadow-lg'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* RIGHT: Theme Toggle & CTA */}
        <div className="hidden lg:flex items-center space-x-3">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full border border-white/18 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-black" />}
          </button>

          <button
            onClick={onStartRecognition}
            className="group inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-accent hover:text-black transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
          >
            <span>Start Recognition</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full border border-white/18 text-white"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-black" />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-full border border-white/18 text-white hover:bg-white/10 transition-colors focus:outline-none"
            aria-label="Open Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE FULL-SCREEN OVERLAY MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[73px] bg-black/95 backdrop-blur-2xl z-40 lg:hidden flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex flex-col space-y-3 pt-4">
              <span className="text-xs uppercase tracking-widest text-white/55 font-mono mb-2">Navigation Menu</span>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-3 px-4 rounded-xl text-lg font-medium transition-all ${
                    activeTab === item.id
                      ? 'bg-white text-black font-semibold'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-6 border-t border-white/18 mb-8">
              <button
                onClick={() => {
                  onStartRecognition();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-4 rounded-full bg-accent text-black font-semibold flex items-center justify-center space-x-2 text-base hover:bg-white transition-colors shadow-xl"
              >
                <span>Start Recognition</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
