import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchFromStrapi, getStrapiMedia } from '../services/api';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';

const BlogPost = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [relatedBlogs, setRelatedBlogs] = useState([]);

    useEffect(() => {
        const loadBlog = async () => {
            try {
                setLoading(true);
                let data;

                // Check if id is numeric (ID) or string (Slug)
                const isId = /^\d+$/.test(id);

                if (isId) {
                    data = await fetchFromStrapi(`articles/${id}`);
                } else {
                    const response = await fetchFromStrapi('articles', {
                        filters: { slug: id },
                        populate: '*'
                    });
                    if (response && response.data && response.data.length > 0) {
                        data = { data: response.data[0] };
                    }
                }

                if (data && data.data) {
                    setBlog(data.data);

                    // Fetch related blogs
                    const attributes = data.data.attributes || data.data;
                    const category = attributes.category;

                    if (category) {
                        const related = await fetchFromStrapi('articles', {
                            filters: {
                                category: { $eq: category },
                                slug: { $ne: attributes.slug } // Exclude current
                            },
                            pagination: { limit: 2 }
                        });
                        if (related && related.data) {
                            setRelatedBlogs(related.data);
                        }
                    }
                }
            } catch (error) {
                console.error("Failed to load blog post", error);
            } finally {
                setLoading(false);
            }
        };

        loadBlog();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <div className="pt-24 pb-20 min-h-screen flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Blog Post Not Found</h2>
                    <Link to="/blogs" className="text-blue-600 hover:underline">Back to Blogs</Link>
                </div>
            </div>
        );
    }

    const attributes = blog.attributes || blog;
    const { title, content, category, publishedAt, readTime, coverImage } = attributes;
    const imageUrl = getStrapiMedia(coverImage);
    const date = new Date(publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return (
        <div className="pt-24 pb-20 bg-white min-h-screen">
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    {category && (
                        <div className="inline-block px-4 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-4">
                            {category}
                        </div>
                    )}
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                        {title}
                    </h1>
                    <div className="flex items-center justify-center text-gray-500 text-sm">
                        <span>{date}</span>
                        {readTime && (
                            <>
                                <span className="mx-3">•</span>
                                <span>{readTime}</span>
                            </>
                        )}
                        <span className="mx-3">•</span>
                        <span>By Debonik Pal</span>
                    </div>
                </div>

                {/* Featured Image */}
                {imageUrl && (
                    <div className="mb-12 rounded-2xl overflow-hidden shadow-lg">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="w-full h-auto object-cover max-h-[500px]"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none text-gray-700 mb-16">
                    {/* Handle both Rich Text (Markdown) and Blocks */}
                    {content && typeof content === 'string' ? (
                        // If markdown/html string
                        <div dangerouslySetInnerHTML={{ __html: content }} />
                    ) : (
                        // If blocks (Strapi v5 default)
                        <BlocksRenderer content={content} />
                    )}
                </div>

                {/* Navigation */}
                <div className="border-t border-gray-200 pt-8 mb-16">
                    <Link to="/blogs" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to All Insights
                    </Link>
                </div>

                {/* Related Posts */}
                {relatedBlogs.length > 0 && (
                    <div className="border-t border-gray-200 pt-16">
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {relatedBlogs.map((related) => {
                                const relatedAttrs = related.attributes || related;
                                const relatedImg = getStrapiMedia(relatedAttrs.coverImage);
                                return (
                                    <div key={related.id || related.documentId} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                        <div className="h-48 overflow-hidden">
                                            {relatedImg ? (
                                                <img
                                                    src={relatedImg}
                                                    alt={relatedAttrs.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200" />
                                            )}
                                        </div>
                                        <div className="p-6">
                                            <h4 className="text-lg font-bold text-gray-900 mb-2">
                                                <Link to={`/blogs/${relatedAttrs.slug || related.documentId || related.id}`} className="hover:text-blue-600">
                                                    {relatedAttrs.title}
                                                </Link>
                                            </h4>
                                            <p className="text-sm text-gray-500">
                                                {new Date(relatedAttrs.publishedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </article>
        </div>
    );
};

export default BlogPost;
