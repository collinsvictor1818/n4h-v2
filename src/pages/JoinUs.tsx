import React from 'react';
import { Link } from 'react-router-dom';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

export const JoinUs: React.FC = () => {
  return (
    <div className="join-us-page animate-fade-in">
      <SectionHero
        hero={pageAssets.joinUs.hero}
        title={<>Be a part of the success...</>}
      />

      <ContentSection bg="white" narrow>
        <h2>Join us…</h2>
        <ul className="plain-list" style={{ fontSize: '1.2rem', lineHeight: 2 }}>
          <li>
            Join us and take a systems approach to implementing preventative{' '}
            <a href="https://www.who.int/news/item/01-12-2021-tripartite-and-unep-support-ohhlep-s-definition-of-one-health" target="_blank" rel="noopener noreferrer">
              One Health
            </a>.
          </li>
          <li>
            Join us on{' '}
            <a href="https://www.linkedin.com/company/nature4health/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{' '}
            to keep up to date on N4H activities and announcements.
          </li>
          <li>
            Join us as a resource partner with financial or in-kind donations to accelerate global impact.{' '}
            <Link to="/contact-us">Contact us</Link> for more information.
          </li>
        </ul>
      </ContentSection>

      <ContentSection bg="grey" narrow>
        <p className="body-text" style={{ textAlign: 'center' }}>
          If you're looking for the Scottish charity that promotes physical and mental health by connecting with nature, please go to{' '}
          <a href="https://www.n4h.co.uk/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
            www.n4h.co.uk
          </a>
        </p>
      </ContentSection>
    </div>
  );
};
export default JoinUs;
