import React from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';

const Blogs = () => {
    // Display only the first 3 blogs on the homepage
    const recentBlogs = blogs.slice(0, 3);

    return (
        <section id="blogs" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Latest Insights</h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Sharing my thoughts and strategies on digital marketing, growth, and branding.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {recentBlogs.map((blog) => (
                        <div key={blog.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center text-sm text-gray-500 mb-2">
                                    <span>{blog.date}</span>
                                    <span className="mx-2">•</span>
                                    <span>{blog.readTime}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                                    <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                                </h3>
                                <p className="text-gray-600 mb-4 line-clamp-3">
                                    {blog.excerpt}
                                </p>
                                <Link to={`/blogs/${blog.id}`} className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center">
                                    Read More
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Link to="/blogs" className="inline-block px-8 py-3 bg-white text-blue-600 font-medium rounded-lg border border-blue-600 hover:bg-blue-50 transition-colors duration-300">
                        View All Articles
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Blogs;
