import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogContent } from '../data/blogContent';
import { blogPostImages } from '../data/pageAssets';
import { ContentSection } from '../components/ContentSection';

export const Blog: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(10);
  const visiblePosts = blogContent.posts.slice(0, visibleCount);

  return (
    <div className="blog-page animate-fade-in">
      <ContentSection bg="white">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Blog</h1>
        <p className="body-text">
          Insights, interviews, and updates on pandemic prevention and One Health from the N4H initiative.
        </p>
      </ContentSection>

      <ContentSection bg="grey">
        <div className="blog-list">
          {visiblePosts.map((post) => {
            const imageUrl = blogPostImages[post.slug];
            return (
              <article key={post.slug} className="blog-list-item">
                {imageUrl && (
                  <div className="blog-list-item__image">
                    <Link to={`/blog/${post.slug}`}>
                      <img src={imageUrl} alt={post.title} />
                    </Link>
                  </div>
                )}
                <div>
                  <p className="blog-list-item__meta">
                    {post.author} · {post.date}
                  </p>
                  <h2 className="blog-list-item__title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  {post.excerpt && (
                    <p className="blog-list-item__excerpt">{post.excerpt}</p>
                  )}
                  <Link to={`/blog/${post.slug}`} className="btn btn-primary btn-sm">
                    Continue reading
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {visibleCount < blogContent.posts.length && (
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              onClick={() => setVisibleCount((c) => c + 6)}
              className="btn btn-outline"
              id="blog-load-more"
            >
              Load More Articles
            </button>
          </div>
        )}
      </ContentSection>
    </div>
  );
};
export default Blog;
