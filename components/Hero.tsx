import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { NAME, JOB_TITLE, PROFILE_IMAGE_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-6 pt-20">

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl">

        {/* Text Layer - Overlay (Front) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen flex flex-col items-center justify-center pointer-events-none z-20">
          <div className="overflow-hidden px-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10vw] md:text-[8rem] leading-none font-display font-bold text-transparent text-stroke text-white opacity-100 whitespace-nowrap"
            >
              AUTHOR
            </motion.h1>
          </div>
        </div>

        {/* Central Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative z-10 w-full max-w-md aspect-[3/4] overflow-hidden"
        >
          <img
            src={PROFILE_IMAGE_URL}
            alt={NAME}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
          />
        </motion.div>

        {/* Text Layer - Bottom Info */}
        <div className="relative z-20 mt-8 text-center overflow-hidden">
          <motion.h2
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="text-4xl md:text-6xl font-display font-bold text-primary mb-4"
          >
            {NAME}.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-secondary text-sm md:text-base tracking-widest uppercase font-medium"
          >
            {JOB_TITLE}
          </motion.p>
        </div>
      </div>

      {/* Bottom Elements */}
      <div className="absolute bottom-12 left-0 right-0 px-8 flex justify-between items-end">

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="hidden md:flex flex-col gap-6"
        >
          <a href="#" className="text-primary hover:text-accent transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-primary hover:text-accent transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-primary hover:text-accent transition-colors"><Mail size={20} /></a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-primary"
        >
          <span className="writing-vertical-rl rotate-180">SCROLL</span>
          <div className="h-12 w-[1px] bg-primary/20 overflow-hidden">
            <div className="h-full w-full bg-primary animate-fade-in" />
          </div>
        </motion.div>

        {/* Empty div for balance */}
        <div className="hidden md:block w-6" />
      </div>
    </section>
  );
};

export default Hero;