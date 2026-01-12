import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Books from '../components/Books';
import Contact from '../components/Contact';

const Home: React.FC = () => {
    return (
        <main>
            <Hero />
            <About />
            <Books />
            <Contact />
        </main>
    );
};

export default Home;
