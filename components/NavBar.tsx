import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAME } from '../constants';

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Books', href: '/books' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (href.startsWith('/#')) {
      const hash = href.replace('/', '');
      if (location.pathname === '/') {
        // We are already home, just scroll
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Navigate home with hash
        navigate('/');
        // Timeout to allow navigation to happen then scroll
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      // Normal navigation
      navigate(href);
    }
  };

  // Hide Navbar on Books Page to avoid overlap with custom Back button
  if (location.pathname === '/books') {
    return null;
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-8 flex justify-between items-center mix-blend-difference text-primary">
        <a
          href="/#home"
          onClick={(e) => handleNavClick('/#home', e)}
          className="text-xl font-display font-bold tracking-tight"
        >
          {NAME}
        </a>

        <button
          onClick={() => setIsMenuOpen(true)}
          className="hidden md:flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity"
        >
          MENU
          <div className="w-8 h-8 flex items-center justify-center">
            <div className="w-8 h-[1px] bg-current" />
          </div>
        </button>

        <button
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden p-2"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-sand-bg flex flex-col justify-center items-center"
          >
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 p-2 hover:rotate-90 transition-transform duration-300"
            >
              <X className="w-8 h-8 text-primary" />
            </button>

            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="text-4xl md:text-6xl font-display font-bold text-primary hover:text-stroke hover:text-transparent transition-all duration-300 cursor-pointer"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="absolute bottom-12 text-sm text-secondary font-mono">
              © {new Date().getFullYear()} {NAME}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;