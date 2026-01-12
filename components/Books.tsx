import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FEATURED_BOOKS } from '../constants';

const Books: React.FC = () => {
    return (
        <section id="books" className="py-32 bg-sand-bg">
            <div className="container mx-auto px-6">
                <div className="mb-20 border-b border-primary/10 pb-8 flex flex-col md:flex-row justify-between items-end gap-4">
                    <div>
                        <span className="block text-xs font-bold tracking-widest text-secondary uppercase mb-4">
                            Selected Works
                        </span>
                        <h2 className="text-4xl md:text-6xl font-display font-bold text-primary">
                            Books
                        </h2>
                    </div>
                    <p className="text-secondary max-w-md text-right hidden md:block">
                        Stories designed to inspire creativity and foster learning in children.
                    </p>
                </div>

                <div className="space-y-32">
                    {FEATURED_BOOKS.map((book, index) => (
                        <motion.div
                            key={book.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 1.5 }}
                            className="grid md:grid-cols-2 gap-12 md:gap-24 items-center group"
                        >
                            <div className={`relative aspect-[3/4] md:aspect-square bg-gray-100 overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                                <motion.img
                                    whileHover={{ scale: 1.05, rotate: 2 }}
                                    transition={{ duration: 0.5 }}
                                    src={book.image}
                                    alt={book.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                            </div>

                            <div className={`${index % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                                <div className="text-xs font-bold text-accent mb-4 uppercase tracking-widest">{book.category}</div>
                                <h3 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6">
                                    {book.title}
                                </h3>
                                <p className={`text-secondary text-lg leading-relaxed mb-8 ${index % 2 === 1 ? 'ml-auto' : ''} max-w-md`}>
                                    {book.description}
                                </p>

                                <a
                                    href={book.amazonLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group/link ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                                >
                                    BUY ON AMAZON
                                    <ArrowUpRight className="w-5 h-5 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <Link
                        to="/books"
                        className="px-8 py-4 border border-primary/20 rounded-full text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 tracking-wide uppercase text-sm"
                    >
                        View All Books
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Books;
