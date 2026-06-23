import React from 'react';
import { Link } from 'react-router-dom';
import { approachContent } from '../data/approachContent';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

export const Approach: React.FC = () => {
  const { hero, intro, howWeWork, whereWeWork, theoryOfChange } = approachContent;

  return (
    <div className="approach-page animate-fade-in">
      <SectionHero
        hero={pageAssets.approach.hero}
        title={hero.title}
      />

      <ContentSection bg="white">
        <h2>{intro.title}</h2>
        <p className="body-text">{intro.text}</p>
      </ContentSection>

      <ContentSection bg="grey">
        <h2>{howWeWork.title}</h2>
        <div className="body-text">
          {howWeWork.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <h2>{whereWeWork.title}</h2>
        <div className="body-text">
          {whereWeWork.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="grey">
        <h2>{theoryOfChange.title}</h2>
        <p className="body-text" style={{ marginBottom: '2rem' }}>{theoryOfChange.subtitle}</p>
        <ul className="plain-list">
          {theoryOfChange.items.map((item, idx) => (
            <li key={idx}>
              <strong>{item.stage}:</strong> {item.description}
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection bg="white">
        <h2>Learn More</h2>
        <p className="body-text">
          <Link to="/phase1" className="btn btn-primary" style={{ marginRight: '1rem' }}>Phase 1</Link>
          <Link to="/phase2" className="btn btn-primary">Phase 2</Link>
        </p>
      </ContentSection>
    </div>
  );
};
export default Approach;
