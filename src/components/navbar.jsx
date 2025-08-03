import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Hamburger icon SVG
const HamburgerIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Animation variants
  const buttonVariants = {
    rest: { scale: 1, boxShadow: "0 0 0 rgba(0,0,0,0)" },
    hover: { scale: 1.05, boxShadow: "0 8px 32px rgba(0,0,0,0.2)", transition: { duration: 0.3, ease: "easeOut" } },
    tap: { scale: 0.95 },
  };

  const underlineVariants = {
    rest: { scaleX: 0, opacity: 0 },
    hover: { scaleX: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const menuVariants = {
    closed: { x: "-100%", opacity: 0, transition: { duration: 0.3 } },
    open: { x: 0, opacity: 1, transition: { duration: 0.3 } },
  };

  return (
    <nav
      className={`bg-transparent text-${isDarkMode ? "white" : "black"} p-3 flex items-center shadow-xl sticky top-0 z-50 transition-colors duration-300`}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-1 rounded-lg bg-transparent hover:bg-white/20 transition-all duration-300 mr-2"
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <HamburgerIcon />
      </button>

      {/* Brand Name */}
      <motion.h1
        className={`font-bold text-base ${isDarkMode ? "text-white animate-text-glow" : "text-black"}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Anand Kumar
      </motion.h1>

      {/* Desktop Navigation */}
      <div className="hidden md:flex space-x-3 ml-auto">
        {[
          { label: "Home", to: "/" },
          { label: "Dashboard", to: "/dashboard", bold: true },
          { label: "Chatbot", to: "/chatbot" },
        ].map((item, index) => (
          <motion.div key={index} className="group relative" variants={buttonVariants} initial="rest" whileHover="hover" whileTap="tap">
            <Link
              to={item.to}
              className={`relative px-3 py-1.5 rounded-lg transition-all duration-300 bg-transparent hover:bg-white/20 border-2 border-transparent text-sm ${
                item.bold ? "font-bold" : "font-medium"
              }`}
            >
              <span>{item.label}</span>
              <motion.span
                className="absolute inset-0 rounded-lg bg-white/20 animate-ripple"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.5, opacity: 0.5, transition: { duration: 0.4 } }}
              />
            </Link>
            <motion.span
              className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 w-3/4 bg-transparent rounded-full"
              variants={underlineVariants}
            />
          </motion.div>
        ))}

        {/* Theme Toggle */}
        <motion.button
          onClick={toggleTheme}
          className="px-2 py-1 rounded-lg bg-transparent hover:bg-white/20 transition-all duration-300 text-sm"
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isDarkMode ? "🌙" : "☀️"}
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed top-0 left-0 w-40 bg-transparent flex flex-col space-y-0.5 p-2 z-50"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <Link to="/" className="px-2 py-1 rounded-lg bg-transparent hover:bg-white/20 transition-all duration-300 text-xs" onClick={toggleMenu}>
              Home
            </Link>
            <Link to="/dashboard" className="px-2 py-1 rounded-lg bg-transparent hover:bg-white/20 transition-all duration-300 text-xs font-bold" onClick={toggleMenu}>
              Dashboard
            </Link>
            <Link to="/chatbot" className="px-2 py-1 rounded-lg bg-transparent hover:bg-white/20 transition-all duration-300 text-xs" onClick={toggleMenu}>
              Chatbot
            </Link>
            <button
              onClick={toggleTheme}
              className="px-2 py-1 rounded-lg bg-transparent hover:bg-white/20 transition-all duration-300 text-xs text-left"
            >
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
