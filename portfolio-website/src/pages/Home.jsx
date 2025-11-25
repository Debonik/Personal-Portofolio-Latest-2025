import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Blogs from '../components/Blogs';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <>
            <Hero />
            <About />
            <Blogs />
            <Contact />
        </>
    );
};

export default Home;
