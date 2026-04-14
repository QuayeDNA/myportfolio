import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Calendar, Clock, Tag, ArrowLeft } from "lucide-react";
import { useSiteDataContext } from "../../contexts/old/SiteDataContext";
import { StructuredData } from "../../components/old/StructuredData";

export const BlogPage: React.FC = () => {
  const { blogPosts } = useSiteDataContext();
  const [selectedPost, setSelectedPost] = useState<string | null>(null);

  const selectedPostData = selectedPost
    ? blogPosts.find((post) => post.id === selectedPost)
    : null;

  if (selectedPostData) {
    return (
      <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 text-green-400 hover:text-green-300 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </button>

          {/* Post Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-green-400">
              {selectedPostData.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(selectedPostData.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {selectedPostData.readTime}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedPostData.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-green-600/20 text-green-400 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Post Content */}
          <div className="prose prose-invert prose-green max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-2xl font-bold text-green-400 mb-4 mt-8 first:mt-0">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-xl font-semibold text-green-300 mb-3 mt-6">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-lg font-medium text-green-300 mb-2 mt-4">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-300 leading-relaxed mb-4">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="text-gray-300 mb-4 ml-6 list-disc">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="text-gray-300 mb-4 ml-6 list-decimal">
                    {children}
                  </ol>
                ),
                li: ({ children }) => <li className="mb-1">{children}</li>,
                code: ({ children }) => (
                  <code className="bg-gray-800 px-2 py-1 rounded text-green-400 text-sm">
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto mb-4">
                    {children}
                  </pre>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-green-500 pl-4 italic text-gray-400 mb-4">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {selectedPostData.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Structured Data for Individual Blog Post */}
        <StructuredData
          type="article"
          data={{
            headline: selectedPostData.title,
            description: selectedPostData.excerpt,
            datePublished: selectedPostData.date,
            dateModified: selectedPostData.date,
            author: {
              name: "David Quaye",
              url: "https://quayedna-portfolio.vercel.app",
            },
            publisher: {
              name: "David Quaye",
              url: "https://quayedna-portfolio.vercel.app",
            },
            url: `https://quayedna-portfolio.vercel.app/blog/${selectedPostData.id}`,
            keywords: Array.isArray(selectedPostData.tags)
              ? selectedPostData.tags.join(", ")
              : "",
          }}
        />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">
            BLOG
          </h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
          <p className="text-gray-300 text-sm lg:text-base">
            Thoughts, insights, and tutorials on development, design, and game
            development.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-gray-800/50 rounded-lg p-6 border border-gray-700 hover:border-green-500/50 transition-all cursor-pointer group focus-within:border-green-500/50 focus-within:ring-2 focus-within:ring-green-500/20"
              onClick={() => setSelectedPost(post.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedPost(post.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Read blog post: ${post.title}`}
            >
              <div className="mb-4">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                  <Calendar className="w-3 h-3" />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                  <span>•</span>
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </div>
                <h2 className="text-lg font-semibold text-green-400 group-hover:text-green-300 transition-colors mb-2">
                  {post.title}
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="bg-green-600/20 text-green-400 px-2 py-1 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
                {post.tags.length > 3 && (
                  <span className="text-gray-400 text-xs px-2 py-1">
                    +{post.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="text-green-400 text-sm font-medium group-hover:text-green-300 transition-colors">
                Read More →
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {blogPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Tag className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No blog posts yet.</p>
              <p className="text-sm">Check back soon for new content!</p>
            </div>
          </div>
        )}
      </div>

      {/* Structured Data for SEO */}
      <StructuredData
        type="website"
        data={{
          name: "David Quaye - Blog",
          description:
            "Thoughts, insights, and tutorials on development, design, and game development.",
          url: "https://quayedna-portfolio.vercel.app/blog",
          author: {
            name: "David Quaye",
            url: "https://quayedna-portfolio.vercel.app",
          },
          publisher: {
            name: "David Quaye",
            url: "https://quayedna-portfolio.vercel.app",
          },
        }}
      />
    </div>
  );
};
