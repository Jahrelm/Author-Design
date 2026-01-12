import React from 'react';
import { motion } from 'framer-motion';
import { BIO_PARAGRAPHS } from '../constants';

const About: React.FC = () => {
    return (
        <section id="about" className="py-32 bg-sand-bg relative">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-16">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="block text-xs font-bold tracking-widest text-secondary uppercase mb-4"
                        >
                            About Me
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 1.5 }}
                            className="text-4xl md:text-6xl font-display font-bold text-primary leading-tight"
                        >
                            Passion for Learning & Storytelling
                        </motion.h2>
                    </div>

                    <div className="grid md:grid-cols-[1fr_200px] gap-12 items-start">
                        <div className="space-y-8 text-lg md:text-xl text-secondary font-light leading-relaxed">
                            {BIO_PARAGRAPHS.map((paragraph, index) => (
                                <motion.p
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (index * 0.1), duration: 1.5 }}
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 1.5 }}
                            className="hidden md:flex flex-col gap-8 border-l border-primary/10 pl-8"
                        >
                            <div>
                                <p className="text-4xl font-display font-bold text-primary">10+</p>
                                <p className="text-xs text-secondary uppercase tracking-widest mt-1">Years in HR/L&D</p>
                            </div>
                            <div>
                                <p className="text-4xl font-display font-bold text-primary">2</p>
                                <p className="text-xs text-secondary uppercase tracking-widest mt-1">Published Books</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
