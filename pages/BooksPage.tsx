import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowLeft, Star, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARCHIVE_BOOKS } from '../constants';
import { WavyBackground } from '../components/WavyBackground';

const FeaturedHero = ({ book }: { book: typeof ARCHIVE_BOOKS[0] }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const imageY = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={containerRef} className="relative flex flex-col justify-start items-center overflow-hidden pt-12 pb-12">
            {/* Background Title - Massive & Decorative */}
            <motion.div
                style={{ y: textY, opacity }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
            >
                <h1 className="text-[15vw] leading-[0.8] font-display font-bold text-primary/5 text-center uppercase tracking-tighter whitespace-nowrap">
                    {book.title}
                </h1>
            </motion.div>

            {/* Main Content */}
            <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">

                {/* Left Info - Editorial Style */}
                <div className="lg:col-span-3 lg:col-start-2 order-2 lg:order-1 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-8 h-[1px] bg-accent"></span>
                            <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">Latest Release</span>
                        </div>

                        <p className="text-lg md:text-xl text-secondary leading-relaxed mb-8 font-light">
                            {book.description}
                        </p>

                        <div className="flex flex-col gap-4 items-start">
                            <a
                                href={book.amazonLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative px-8 py-4 bg-primary text-white overflow-hidden rounded-full transition-all hover:pr-12"
                            >
                                <span className="relative z-10 font-bold tracking-wide text-sm uppercase flex items-center gap-2">
                                    Buy Now <ShoppingBag className="w-4 h-4" />
                                </span>
                                <div className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Center Image - Floating & 3D */}
                <motion.div
                    style={{ y: imageY }}
                    className="lg:col-span-4 lg:col-start-6 order-1 lg:order-2 flex justify-center perspective-1000"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: -20, rotateX: 10 }}
                        animate={{ opacity: 1, scale: 1, rotateY: -15, rotateX: 5 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative z-20 w-full max-w-sm lg:max-w-md aspect-[2/3] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] transition-shadow duration-500 rounded-sm"
                    >
                        <img
                            src={book.image}
                            alt={book.title}
                            className="w-full h-full object-cover rounded-sm"
                        />
                        {/* Realistic Lighting Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/20 pointer-events-none rounded-sm" />

                        {/* Floating elements behind */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </motion.div>

                {/* Right Stats/Decor */}
                <div className="lg:col-span-2 lg:col-start-11 hidden lg:flex flex-col justify-center gap-12 border-l border-primary/10 pl-8">
                    <div className="space-y-2">
                        <span className="text-secondary text-xs uppercase tracking-widest">Genre</span>
                        <p className="font-display font-bold text-xl">{book.category}</p>
                    </div>
                    <div className="space-y-2">
                        <span className="text-secondary text-xs uppercase tracking-widest">Rating</span>
                        <div className="flex gap-1 text-accent">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ListItem = ({ book, index }: { book: typeof ARCHIVE_BOOKS[0], index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className={`flex flex-col md:flex-row gap-12 md:gap-24 items-center py-20 border-t border-primary/10 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
        >
            <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative group cursor-pointer w-full max-w-sm aspect-[3/4]">
                    <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 rounded-sm" />
                    <img
                        src={book.image}
                        alt={book.title}
                        className="relative z-10 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 rounded-sm shadow-xl"
                    />
                </div>
            </div>

            <div className="w-full md:w-1/2 space-y-8">
                <div>
                    <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
                        {book.category}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                        {book.title}
                    </h2>
                    <p className="text-lg text-secondary leading-relaxed max-w-md">
                        {book.description}
                    </p>
                </div>

                <a
                    href={book.amazonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-primary font-bold uppercase tracking-wider text-sm hover:text-accent transition-colors group"
                >
                    Get your copy
                    <span className="p-2 bg-primary/5 rounded-full group-hover:bg-accent group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                    </span>
                </a>
            </div>
        </motion.div>
    );
}

const BooksPage: React.FC = () => {
    const featuredBook = ARCHIVE_BOOKS[0];
    const otherBooks = ARCHIVE_BOOKS.slice(1);

    return (
        <div className="min-h-screen bg-sand-bg relative">
            <WavyBackground />

            <div className="fixed top-0 left-0 p-8 z-50 mix-blend-difference">
                <Link to="/" className="inline-flex items-center gap-2 text-primary font-bold hover:opacity-70 transition-opacity">
                    <ArrowLeft className="w-5 h-5" />
                    <span className="uppercase tracking-widest text-sm hidden md:block">Back</span>
                </Link>
            </div>

            <FeaturedHero book={featuredBook} />

            <div className="container mx-auto px-6 pb-32">
                <div className="mb-10 mt-0 flex items-end gap-6">
                    <h3 className="text-[4rem] md:text-[6rem] opacity-10 font-display font-bold text-primary leading-none">
                        Archive
                    </h3>
                </div>

                <div className="flex flex-col">
                    {otherBooks.map((book, index) => (
                        <ListItem key={book.id} book={book} index={index} />
                    ))}
                    {otherBooks.length === 0 && (
                        <div className="py-20 text-center border-t border-primary/10">
                            <p className="text-secondary italic">More publications coming soon.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BooksPage;
