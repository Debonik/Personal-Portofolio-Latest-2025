import React from 'react';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "Social Media Growth Campaign",
            description: "Executed a comprehensive Instagram and LinkedIn strategy for a fintech startup, resulting in a 200% increase in follower count and 150% engagement growth over 6 months.",
            tags: ["Social Media", "Content Strategy", "Analytics"],
            image: "https://via.placeholder.com/400x250?text=Social+Media+Growth"
        },
        {
            id: 2,
            title: "SEO Optimization Project",
            description: "Conducted a full site audit and implemented on-page and technical SEO improvements for an e-commerce client, driving a 40% increase in organic traffic.",
            tags: ["SEO", "Keyword Research", "Technical SEO"],
            image: "https://via.placeholder.com/400x250?text=SEO+Project"
        },
        {
            id: 3,
            title: "PPC Ad Campaign",
            description: "Managed a Google Ads campaign with a budget of $10k/month, optimizing for conversions and achieving a 300% ROAS (Return on Ad Spend).",
            tags: ["Google Ads", "PPC", "SEM"],
            image: "https://via.placeholder.com/400x250?text=PPC+Campaign"
        },
        {
            id: 4,
            title: "Content Marketing Strategy",
            description: "Developed and executed a content calendar for a B2B SaaS company, producing high-quality blog posts and whitepapers that generated 500+ qualified leads.",
            tags: ["Content Marketing", "Lead Gen", "Copywriting"],
            image: "https://via.placeholder.com/400x250?text=Content+Strategy"
        }
    ];

    return (
        <section id="projects" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Case Studies</h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Here are some of the successful campaigns and strategies I've implemented.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <div key={project.id} className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group">
                            <div className="h-64 overflow-hidden rounded-t-xl relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <div className="flex gap-4">
                                        <a href="#" className="px-6 py-2 bg-white text-gray-900 font-medium rounded-full hover:bg-gray-100 transition-colors">Demo</a>
                                        <a href="#" className="px-6 py-2 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors">Code</a>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                                <p className="text-gray-600 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
