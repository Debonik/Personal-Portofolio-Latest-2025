import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} Debonik Pal. All rights reserved.
                    </p>
                </div>
                <div className="flex space-x-6">
                    <a href="#home" className="text-gray-400 hover:text-white text-sm transition-colors">Home</a>
                    <a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors">About</a>
                    <a href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
