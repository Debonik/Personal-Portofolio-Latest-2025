import React from 'react';

const About = () => {
    const skills = [
        "On Page SEO", "Technical SEO", "Google Ads", "Social Media Marketing", "Content Strategy", "Google Analytics", "Email Marketing", "Copywriting", "CRM", "Meta Ads"
    ];

    const stats = [
        { label: "Years Experience", value: "7+" },
        { label: "Clients Served", value: "20+" },
        { label: "Ad Spend Managed", value: "$400k+" },
        { label: "ROI Generated", value: "200%" },
    ];

    const experience = [
        {
            role: "Senior Digital Strategist",
            company: "Growth Marketing Agency",
            period: "2023 - Present",
            description: "Leading a team of 5 marketers, overseeing strategy for key accounts, and driving 40% YoY revenue growth for clients."
        },
        {
            role: "Digital Marketing Specialist",
            company: "Tech Startup",
            period: "2021 - 2023",
            description: "Managed paid acquisition channels (Google & Meta Ads), optimized landing pages, and implemented email automation workflows."
        },
        {
            role: "SEO Analyst",
            company: "Jio Embibe",
            period: "Mar 2022 - Dec 2022",
            description: "Created SEO-optimized blog content, social media graphics, and video scripts for various SMB clients."
        },
        {
            role: "SEO Analyst",
            company: "Jio Embibe",
            period: "Mar 2022 - Dec 2022",
            description: "Created SEO-optimized blog content, social media graphics, and video scripts for various SMB clients."
        },
        {
            role: "SEO Analyst",
            company: "Jio Embibe",
            period: "Mar 2022 - Dec 2022",
            description: "Created SEO-optimized blog content, social media graphics, and video scripts for various SMB clients."
        }
    ];

    const certifications = [
        { name: "Google Analytics Certified", issuer: "Google", year: "2023" },
        { name: "Google Ads Search", issuer: "Google", year: "2022" },
        { name: "HubSpot Content Marketing", issuer: "HubSpot", year: "2021" },
        { name: "Meta Certified Media Buying", issuer: "Meta", year: "2023" }
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded"></div>
                </div>

                {/* Bio & Skills */}
                <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-20">
                    <div className="md:w-1/2">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Get to know me!</h3>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            I'm a results-driven Digital Marketer with a passion for helping businesses grow their online presence.
                            I specialize in creating data-driven strategies that drive traffic, engagement, and conversions.
                            My journey in marketing has led me to work with diverse brands, optimizing their digital footprint and maximizing ROI.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            When I'm not analyzing data or crafting campaigns, you can find me exploring new marketing trends, reading industry blogs, or networking with fellow marketers.
                            I'm always open to new challenges and collaborations.
                        </p>
                        <a href="#contact" className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300">
                            Let's Talk
                        </a>
                    </div>

                    <div className="md:w-1/2">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-6">My Skills</h3>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill) => (
                                <span key={skill} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors duration-300 cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                            <div className="text-gray-600 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Experience & Certifications Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Experience */}
                    <div>
                        <h3 className="text-2xl font-semibold text-gray-800 mb-8 flex items-center">
                            <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-sm">💼</span>
                            Experience
                        </h3>
                        <div className="space-y-8 border-l-2 border-blue-100 ml-3 pl-8 relative">
                            {experience.map((exp, index) => (
                                <div key={index} className="relative">
                                    <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full border-4 border-white bg-blue-600"></div>
                                    <h4 className="text-xl font-bold text-gray-900">{exp.role}</h4>
                                    <div className="text-blue-600 font-medium mb-2">{exp.company} | {exp.period}</div>
                                    <p className="text-gray-600">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <h3 className="text-2xl font-semibold text-gray-800 mb-8 flex items-center">
                            <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-sm">🏆</span>
                            Certifications
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {certifications.map((cert, index) => (
                                <div key={index} className="p-6 border border-gray-100 rounded-xl hover:border-blue-100 hover:shadow-md transition-all bg-white">
                                    <h4 className="font-bold text-gray-900 mb-1">{cert.name}</h4>
                                    <p className="text-sm text-gray-500">{cert.issuer}</p>
                                    <p className="text-xs text-blue-600 mt-2">{cert.year}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
