import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 pt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                        Hi, I'm <span className="text-blue-600">Debonik Pal</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-8">
                        Digital Marketer & Strategist helping brands grow.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <a
                            href="#blogs"
                            className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
                        >
                            View Insights
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-white text-blue-600 font-medium rounded-lg border border-blue-600 hover:bg-blue-50 transition-colors duration-300"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>
                <div className="md:w-1/2 flex justify-center">
                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1 shadow-2xl animate-blob">
                        <div className="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center">
                            {/* Placeholder for profile image */}
                            <span className="text-6xl">👨‍💻</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
