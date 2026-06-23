import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogContent } from '../data/blogContent';
import { blogPostImages } from '../data/pageAssets';
import { ContentSection } from '../components/ContentSection';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogContent.posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <ContentSection bg="white" narrow>
        <h1>Post Not Found</h1>
        <p className="body-text">The blog post you are looking for does not exist or has been moved.</p>
        <Link to="/blog" className="btn btn-primary" id="blog-post-back-404">
          Back to Blog
        </Link>
      </ContentSection>
    );
  }

  const paragraphs = post.content.split('\n\n');
  const imageUrl = blogPostImages[post.slug];

  return (
    <article className="blog-post-page animate-fade-in">
      <ContentSection bg="grey" narrow>
        <Link to="/blog" style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.9rem' }} id="blog-post-back-link">
          ← Back to Blog
        </Link>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-grey-600)', margin: '1.5rem 0 0.75rem' }}>
          By {post.author} · {post.date}
        </p>
        <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.2 }}>{post.title}</h1>
        {imageUrl && (
          <div style={{ marginTop: '2rem' }}>
            <img src={imageUrl} alt={post.title} style={{ width: '100%', maxHeight: '480px', objectFit: 'cover' }} />
          </div>
        )}
      </ContentSection>

      <ContentSection bg="white" narrow>
        {post.excerpt && (
          <p className="body-text" style={{ fontSize: '1.2rem', fontWeight: 500, marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--color-border)' }}>
            {post.excerpt}
          </p>
        )}
        <div className="body-text">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/blog" className="btn btn-outline" id="blog-post-back-bottom">
            All Articles
          </Link>
          <a
            href="https://www.linkedin.com/company/nature4health/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            id="blog-post-share"
          >
            Share on LinkedIn
          </a>
        </div>
      </ContentSection>
    </article>
  );
};
export default BlogPost;
