import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchFromStrapi, getStrapiMedia } from '../services/api';

const AllBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [categories, setCategories] = useState(['All']);

    useEffect(() => {
        const loadBlogs = async () => {
            try {
                setLoading(true);
                const data = await fetchFromStrapi('articles');
                if (data && data.data) {
                    setBlogs(data.data);
                    // Extract categories (Strapi v5: access directly, v4: access via attributes)
                    const uniqueCategories = ['All', ...new Set(data.data.map(blog => {
                        const attributes = blog.attributes || blog;
                        return attributes.category;
                    }).filter(Boolean))];
                    setCategories(uniqueCategories);
                }
            } catch (error) {
                console.error("Failed to load blogs", error);
            } finally {
                setLoading(false);
            }
        };
        loadBlogs();
    }, []);

    const filteredBlogs = selectedCategory === 'All'
        ? blogs
        : blogs.filter(blog => {
            const attributes = blog.attributes || blog;
            return attributes.category === selectedCategory;
        });

    if (loading) {
        return (
            <div className="pt-24 pb-20 min-h-screen flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">All Insights</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Explore the latest strategies, trends, and guides in digital marketing.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredBlogs.map((blog) => {
                        const attributes = blog.attributes || blog;
                        const { title, excerpt, category, publishedAt, readTime, coverImage, slug } = attributes;
                        const imageUrl = getStrapiMedia(coverImage);
                        const date = new Date(publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                        return (
                            <div key={blog.id || blog.documentId} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                                <div className="h-48 overflow-hidden relative">
                                    {imageUrl ? (
                                        <img
                                            src={imageUrl}
                                            alt={title}
                                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                                    )}
                                    {category && (
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600">
                                            {category}
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center text-sm text-gray-500 mb-2">
                                        <span>{date}</span>
                                        {readTime && (
                                            <>
                                                <span className="mx-2">•</span>
                                                <span>{readTime}</span>
                                            </>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                                        <Link to={`/blogs/${slug || blog.documentId || blog.id}`}>{title}</Link>
                                    </h3>
                                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                                        {excerpt}
                                    </p>
                                    <Link to={`/blogs/${slug || blog.documentId || blog.id}`} className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center mt-auto">
                                        Read Article
                                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AllBlogs;
