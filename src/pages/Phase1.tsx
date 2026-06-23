import React from 'react';
import { Link } from 'react-router-dom';
import { projectsContent } from '../data/projectsContent';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';
import { ImageTextRow } from '../components/ImageTextRow';

export const Phase1: React.FC = () => {
  const { title, subtitle, description, goals, countries } = projectsContent.phase1;
  const countryImages = pageAssets.phase1.countries;

  return (
    <div className="phase1-page animate-fade-in">
      <SectionHero
        hero={pageAssets.phase1.hero}
        title={title}
        subtitle={subtitle}
      />

      <ContentSection bg="white" narrow>
        <p className="body-text">{description}</p>
        <p className="body-text" style={{ marginTop: '1.5rem' }}>
          Each partner country engages in a phased scoping process — beginning with multi-stakeholder workshops —
          before co-developing an integrated, context-specific implementation plan combining environmental,
          animal, and human health priorities.
        </p>
      </ContentSection>

      <ContentSection bg="grey">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img
            src={pageAssets.phase1.countriesMap}
            alt="Phase 1 countries map"
            style={{ maxWidth: '800px', width: '100%', margin: '0 auto' }}
          />
        </div>
        <h2>Phase 1 Goals</h2>
        <ul className="plain-list">
          {goals.map((goal, idx) => (
            <li key={idx}>{goal}</li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection bg="white">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Phase 1 Countries</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {countries.map((country, idx) => {
            const imageUrl = countryImages[country.name as keyof typeof countryImages];
            return (
              <ImageTextRow
                key={idx}
                imageUrl={imageUrl}
                alt={country.name}
                imagePosition={idx % 2 === 0 ? 'right' : 'left'}
              >
                <h3>{country.name}</h3>
                <div className="body-text">
                  <p>{country.description}</p>
                  <p>{country.details}</p>
                </div>
              </ImageTextRow>
            );
          })}
        </div>
      </ContentSection>

      <ContentSection bg="grey">
        <h2>Continue Exploring</h2>
        <p className="body-text" style={{ marginBottom: '2rem' }}>
          Learn more about our approach or see our Phase 2 partner jurisdictions.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/approach" className="btn btn-primary" id="phase1-approach-link">Our Approach</Link>
          <Link to="/phase2" className="btn btn-outline" id="phase1-phase2-link">Phase 2 Jurisdictions</Link>
        </div>
      </ContentSection>
    </div>
  );
};
export default Phase1;
