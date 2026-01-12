import React from 'react';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-sand-bg">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20">

          {/* Contact Info */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="block text-xs font-bold tracking-widest text-secondary uppercase mb-4"
            >
              Get in Touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 1.5 }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-12 leading-tight"
            >
              Let's start a conversation.
            </motion.h2>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 1.5 }}
              >
                <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-2">Email</p>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-2xl md:text-3xl font-display font-bold text-primary hover:text-accent transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 1.5 }}
              >
                <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-2">Phone</p>
                <a href={`tel:${CONTACT_INFO.phone}`} className="text-2xl md:text-3xl font-display font-bold text-primary hover:text-accent transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1.5 }}
            className="pt-8"
          >
            <form className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="group">
                  <label className="block text-xs font-bold tracking-widest text-secondary uppercase mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full py-4 bg-transparent border-b border-primary/20 focus:border-primary outline-none text-primary text-lg transition-colors placeholder-primary/30"
                    placeholder="John Doe"
                  />
                </div>
                <div className="group">
                  <label className="block text-xs font-bold tracking-widest text-secondary uppercase mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full py-4 bg-transparent border-b border-primary/20 focus:border-primary outline-none text-primary text-lg transition-colors placeholder-primary/30"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-xs font-bold tracking-widest text-secondary uppercase mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full py-4 bg-transparent border-b border-primary/20 focus:border-primary outline-none text-primary text-lg transition-colors resize-none placeholder-primary/30"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button className="group flex items-center gap-4 text-primary font-bold tracking-widest uppercase hover:text-accent transition-colors">
                Send Message
                <span className="w-12 h-[1px] bg-current group-hover:w-20 transition-all duration-300"></span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;