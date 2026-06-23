import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { aboutContent } from '../data/aboutContent';
import { pageAssets } from '../data/pageAssets';
import { Accordion } from '../components/Accordion';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

export const About: React.FC = () => {
  const { whatIsN4H, faqs } = aboutContent;
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#faq') {
      const el = document.getElementById('faq');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="about-page animate-fade-in">
      <SectionHero
        hero={pageAssets.about.hero}
        title={<>Our health depends on the health of <br />our planet</>}
      />

      <ContentSection bg="white">
        <h2>{whatIsN4H.title}</h2>
        <div className="body-text">
          {whatIsN4H.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <div style={{ marginTop: '2.5rem' }}>
          <a
            href={whatIsN4H.termsOfReferenceLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            id="about-tor-btn"
          >
            N4H Terms of Reference
          </a>
        </div>
        <div style={{ marginTop: '3rem', maxWidth: '200px' }}>
          <img src={pageAssets.about.logo} alt="Nature for Health (N4H)" style={{ width: '100%' }} />
        </div>
      </ContentSection>

      <ContentSection id="faq" bg="grey">
        <h2>Frequently Asked Questions</h2>
        <Accordion items={faqs} />
      </ContentSection>
    </div>
  );
};
export default About;
