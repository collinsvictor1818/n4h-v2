import React from 'react';
import { Link } from 'react-router-dom';
import type { PageHero } from '../data/pageAssets';

interface SectionHeroProps {
  hero: PageHero;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
  ctaText?: string;
  ctaLink?: string;
  photoCredit?: string;
  animated?: boolean;
}

export const SectionHero: React.FC<SectionHeroProps> = ({
  hero,
  title,
  subtitle,
  className = '',
  ctaText,
  ctaLink,
  photoCredit,
  animated = false,
}) => {
  const align = hero.titleAlign ?? 'right';
  const titleClass =
    align === 'center'
      ? 'section-hero__title section-hero__title--center'
      : align === 'left'
        ? 'section-hero__title section-hero__title--left'
        : 'section-hero__title';

  const heroClass = `section-hero ${animated ? 'section-hero--animated' : ''} ${className}`.trim();

  if (animated) {
    return (
      <section className={heroClass} aria-label="Page hero">
        <div
          className="section-hero__bg"
          style={{
            backgroundImage: `url("${hero.image}")`,
            backgroundPosition: hero.objectPosition ?? 'center center',
          }}
          role="img"
          aria-label={photoCredit ?? 'Hero image'}
        />
        <div
          className="section-hero__overlay"
          style={{
            background: `linear-gradient(rgba(27, 32, 26, ${hero.overlayOpacity}), rgba(27, 32, 26, ${hero.overlayOpacity}))`,
          }}
        />
        <div className="section-hero__reveal" aria-hidden="true" />

        <div
          className="container section-hero__content"
          style={{ textAlign: align }}
        >
          {title && <h1 className={titleClass}>{title}</h1>}
          {subtitle && <p className="section-hero__subtitle">{subtitle}</p>}
          {ctaText && ctaLink && (
            <Link
              to={ctaLink}
              className="section-hero__cta btn--arrow"
              style={{ marginTop: '2rem' }}
            >
              {ctaText}
            </Link>
          )}
        </div>

        {photoCredit && (
          <div className="section-hero__photo-credit">
            <span className="section-hero__photo-credit-text">{photoCredit}</span>
          </div>
        )}
      </section>
    );
  }

  return (
    <section
      className={heroClass}
      style={{
        backgroundImage: `linear-gradient(rgba(27, 32, 26, ${hero.overlayOpacity}), rgba(27, 32, 26, ${hero.overlayOpacity})), url("${hero.image}")`,
        backgroundPosition: hero.objectPosition ?? 'center center',
      }}
      aria-label="Page hero"
    >
      <div
        className="container section-hero__content"
        style={{ textAlign: align }}
      >
        {title && <h1 className={`${titleClass} js-fade`}>{title}</h1>}
        {subtitle && <p className="section-hero__subtitle js-fade">{subtitle}</p>}
        {ctaText && ctaLink && (
          <Link
            to={ctaLink}
            className="section-hero__cta btn--arrow js-fade"
            style={{ marginTop: '2rem' }}
          >
            {ctaText}
          </Link>
        )}
      </div>
      {photoCredit && (
        <div className="section-hero__photo-credit">
          <span className="section-hero__photo-credit-text">{photoCredit}</span>
        </div>
      )}
    </section>
  );
};
