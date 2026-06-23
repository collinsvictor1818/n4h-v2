import React from 'react';
import { Link } from 'react-router-dom';
import { projectsContent } from '../data/projectsContent';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';
import { ImageTextRow } from '../components/ImageTextRow';

const countryLinks: Record<string, string> = {
  Bhutan: '/bhutan',
  Uzbekistan: '/uzbekistan',
};

export const Phase2: React.FC = () => {
  const { subtitle, description, announcement, countries } = projectsContent.phase2;
  const countryImages = pageAssets.phase2.countries;

  return (
    <div className="phase2-page animate-fade-in">
      <SectionHero
        hero={pageAssets.phase2.hero}
        title="Phase II Partner Jurisdictions"
        subtitle={subtitle}
      />

      <ContentSection bg="white" narrow>
        <p className="body-text">{description}</p>
      </ContentSection>

      <ContentSection bg="grey" narrow>
        <h2>About the Announcement</h2>
        <p className="body-text">{announcement}</p>
      </ContentSection>

      <ContentSection bg="white" narrow>
        <h2>A Systems Approach to Prevention</h2>
        <p className="body-text">
          Phase II builds on the success and lessons of Phase I — applying a systems approach to upstream pandemic prevention that recognises the deep interlinkages between human, animal, and ecosystem health. Each new jurisdiction will work with N4H partners to develop context-specific strategies, strengthen One Health governance, and implement preventative actions at the national and sub-national level.
        </p>
      </ContentSection>

      <ContentSection bg="grey">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img
            src={pageAssets.phase2.countriesMap}
            alt="Phase 2 countries map"
            style={{ maxWidth: '800px', width: '100%', margin: '0 auto' }}
          />
        </div>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Phase II Partner Jurisdictions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {countries.map((country, idx) => {
            const imageUrl = countryImages[country.name as keyof typeof countryImages];
            const countryLink = countryLinks[country.name];
            return (
              <ImageTextRow
                key={idx}
                imageUrl={imageUrl}
                alt={country.name}
                imagePosition={idx % 2 === 0 ? 'right' : 'left'}
              >
                <h3>
                  {countryLink ? (
                    <Link to={countryLink} style={{ color: 'inherit' }}>{country.name}</Link>
                  ) : (
                    country.name
                  )}
                </h3>
                <div className="body-text">
                  <p>{country.description}</p>
                  <p>{country.details}</p>
                </div>
              </ImageTextRow>
            );
          })}
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <h2>Continue Exploring</h2>
        <p className="body-text" style={{ marginBottom: '2rem' }}>
          Learn more about Phase 1 countries or get in touch.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/phase1" className="btn btn-primary" id="phase2-to-phase1">Phase 1 Countries</Link>
          <Link to="/contact-us" className="btn btn-outline" id="phase2-contact">Contact Us</Link>
        </div>
      </ContentSection>
    </div>
  );
};
export default Phase2;
