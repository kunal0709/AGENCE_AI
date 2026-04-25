
import React, { useState, useEffect } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { motion } from "motion/react"
const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll hone par navbar ka background change karne ke liye
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Service", href: "#services" },
    { name: "Our Work", href: "#our-work" },
    { name: "Contact", href: "#contact-us" },
  ];

  return (
    <motion.div 
    initial={{opacity:0, y: -50}}
    animate={{opacity:1, y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-12 lg:px-24 xl:px-40 ${
        scrolled 
          ? "py-3 bg-white/70 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg border-b border-white/20" 
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo Section */}
        <div className="flex items-center">
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            className="w-32 sm:w-36 hover:opacity-80 transition-opacity cursor-pointer"
            alt="logo"
          />
        </div>

        {/* Desktop Navigation - Middle */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right Side Tools */}
        <div className="flex items-center gap-3 sm:gap-6">
          <ThemeToggleBtn theme={theme} setTheme={setTheme} />
          
          {/* Action Button */}
          <a
            href="#contact-us"
            className="hidden sm:flex items-center gap-2 bg-primary text-white px-7 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/25 hover:scale-105 active:scale-95 transition-all"
          >
            Connect 
            <img src={assets.arrow_icon} className="w-3.5 brightness-0 invert" alt="arrow" />
          </a>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-xl bg-gray-100 dark:bg-gray-800"
          >
            <img
              src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
              alt="menu"
              className="w-6"
            />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar - Ultra Smooth */}
      <div
        className={`fixed inset-0 z-[60] bg-white dark:bg-gray-900 flex flex-col p-8 transition-all duration-700 ease-in-out md:hidden ${
          sidebarOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex justify-between items-center mb-16">
          <img src={theme === "dark" ? assets.logo_dark : assets.logo} className="w-32" alt="" />
          <button 
            onClick={() => setSidebarOpen(false)}
            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800"
          >
            <img src={assets.close_icon} alt="close" className="w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className="text-4xl font-bold text-gray-900 dark:text-white hover:text-primary transition-colors"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="mt-auto">
           <p className="text-gray-500 mb-4 font-medium text-sm">Ready to start a project?</p>
           <a href="#contact" className="block text-center bg-primary text-white py-4 rounded-2xl font-bold">
              Say Hello
           </a>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;


