import React from 'react';
import { Link } from 'react-router-dom';
import { resourcesContent } from '../data/resourcesContent';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

export const ScopingGuide: React.FC = () => {
  const { hero, intro, downloadLink, feedbackFormLink } = resourcesContent.scopingGuide;

  return (
    <div className="scoping-guide-page animate-fade-in">
      <SectionHero
        hero={pageAssets.scopingGuide.hero}
        title={hero.title}
      />

      <ContentSection bg="white" narrow>
        <h2>{intro.title}</h2>
        <p className="body-text" style={{ fontWeight: 600, marginBottom: '2rem' }}>{intro.subtitle}</p>
        <div className="body-text">
          {intro.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="grey" narrow>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ textAlign: 'center' }}>
            <a href={downloadLink} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              Click here to read <br />the N4H Scoping Guide
            </a>
          </h2>
        </div>
      </ContentSection>

      <ContentSection bg="white" narrow>
        <p className="body-text" style={{ fontSize: '1.2rem' }}>
          If you have read or used the N4H scoping guide, we'd appreciate your feedback!{' '}
          <br />
          Please complete this{' '}
          <a href={feedbackFormLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
            short feedback form
          </a>.
        </p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/contact-us" className="btn btn-outline" id="scoping-contact-link">
            Contact Us
          </Link>
        </div>
      </ContentSection>
    </div>
  );
};
export default ScopingGuide;
