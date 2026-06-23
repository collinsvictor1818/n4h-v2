import React from 'react';
import { Link } from 'react-router-dom';
import { resourcesContent } from '../data/resourcesContent';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

const YouTubeEmbed: React.FC<{ id: string; title: string }> = ({ id, title }) => (
  <div className="video-embed">
    <iframe
      src={`https://www.youtube.com/embed/${id}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </div>
);

export const Webinars: React.FC = () => {
  const { hero, latest, past } = resourcesContent.webinars;

  return (
    <div className="webinars-page animate-fade-in">
      <SectionHero
        hero={pageAssets.webinars.hero}
        title={<span style={{ color: '#fff' }}>{hero.title}</span>}
      />

      <ContentSection bg="white">
        <h2>Latest Webinar</h2>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{latest.title}</h3>
        <div className="body-text" style={{ marginBottom: '2rem' }}>
          {latest.description.split('\n\n').map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <YouTubeEmbed id={latest.youtubeId} title={latest.title} />
      </ContentSection>

      <ContentSection bg="grey">
        <h2 style={{ textAlign: 'center' }}>Past Webinars</h2>
        <p className="body-text" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Browse previous webinars, expert dialogues, and knowledge-sharing sessions from the Nature4Health initiative.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {past.map((webinar, idx) => (
            <div key={idx}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{webinar.title}</h3>
              <p className="body-text" style={{ marginBottom: '1rem' }}>{webinar.description}</p>
              <YouTubeEmbed id={webinar.youtubeId} title={webinar.title} />
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <h2>More Resources</h2>
        <p className="body-text" style={{ marginBottom: '2rem' }}>
          Download our Scoping Guide or read the latest blog updates from N4H.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/resources/scoping-guide" className="btn btn-primary" id="webinars-scoping-link">Scoping Guide</Link>
          <Link to="/blog" className="btn btn-outline" id="webinars-blog-link">Blog &amp; Updates</Link>
        </div>
      </ContentSection>
    </div>
  );
};
export default Webinars;
