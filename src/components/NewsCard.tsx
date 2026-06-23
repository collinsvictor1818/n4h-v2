import React from 'react';
import { Link } from 'react-router-dom';

export interface NewsCardProps {
  image?: string;
  category: string;
  title: string;
  date: string;
  readTime?: string;
  href: string;
  external?: boolean;
  className?: string;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  image,
  category,
  title,
  date,
  readTime,
  href,
  external = false,
  className = '',
}) => {
  const content = (
    <>
      {image && (
        <div className="news-card__image">
          <img src={image} alt="" loading="lazy" />
        </div>
      )}
      <div className="news-card__body">
        <div className="news-card__meta">
          <span className="news-card__tag">{category}</span>
          <span className="news-card__date">{date}</span>
          {readTime && <span className="news-card__read-time">{readTime}</span>}
        </div>
        <h3 className="news-card__title">{title}</h3>
        <span className="news-card__cta nav-interactive">
          Continue reading
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </>
  );

  const cardClass = `news-card ${className}`.trim();

  if (external || href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cardClass}>
        {content}
      </a>
    );
  }

  return (
    <Link to={href} className={cardClass}>
      {content}
    </Link>
  );
};
