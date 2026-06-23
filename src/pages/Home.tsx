import React from 'react';
import { Link } from 'react-router-dom';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ImageTextRow } from '../components/ImageTextRow';
import { ImageBand } from '../components/ImageBand';
import { ContentSection } from '../components/ContentSection';
import { StatCallouts } from '../components/StatCallouts';
import { NewsCard } from '../components/NewsCard';

export const Home: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const { home } = pageAssets;

  return (
    <div className="home-page">
      <SectionHero
        hero={home.hero}
        title={<>Healthy Planet <br /> Healthy People <br /> Healthy Animals</>}
        ctaText="Learn About Our Approach"
        ctaLink="/approach"
        photoCredit="© Nature for Health"
        animated
      />

      <ContentSection bg="beige" className="home-stats-section">
        <StatCallouts
          stats={[
            { value: '10+', label: 'Countries engaged across Phase I and Phase II programmes' },
            { value: '75%', label: 'Of emerging infectious diseases linked to animal origins' },
            { value: 'KMGBF', label: 'Supporting implementation of the Kunming-Montreal Global Biodiversity Framework' },
          ]}
        />
      </ContentSection>

      <ContentSection bg="white">
        <ImageTextRow imageUrl={home.whyItMatters} alt="Smoking field" imagePosition="right">
          <h2 className="js-fade">Why This Matters</h2>
          <div className="body-text js-fade">
            <p>Pandemics are not random—they are driven by how we interact with nature.</p>
            <p>As ecosystems are degraded and biodiversity is lost, the risk of diseases spilling over from animals to humans increases.</p>
            <p>Protecting nature is one of the most effective ways to protect human health.</p>
          </div>
        </ImageTextRow>
      </ContentSection>

      <ContentSection bg="white" className="home-n4h-section">
        <div className="fluid-two-col">
          <div className="fluid-two-col__image image-zoom" style={{ minHeight: '400px' }}>
            <div className="video-embed js-fade">
              <iframe
                src="https://www.youtube.com/embed/6k18DbLwfDg?feature=oembed"
                title="N4H introductory animation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
          <div className="fluid-two-col__text js-fade">
            <h2>What is Nature for Health?</h2>
            <div className="body-text" style={{ marginBottom: '2.5rem' }}>
              <p>Nature for Health (N4H) is a global initiative working to prevent pandemics by addressing their environmental drivers.</p>
              <p>We strengthen the One Health approach—recognizing the links between human, animal, and ecosystem health.</p>
              <p>Through partnerships, N4H supports action, policy, and capacity building at country and regional levels.</p>
            </div>
            <Link to="/about" className="btn btn-primary btn--arrow js-fade" id="home-more-about">
              More about us
            </Link>
          </div>
        </div>
      </ContentSection>

      <ImageBand imageUrl={home.approachBand} overlayOpacity={0.4}>
        <div className="fluid-two-col js-fade" style={{ textAlign: 'left' }}>
          <h2>Our Approach</h2>
          <p className="body-text" style={{ color: '#fff', margin: 0 }}>
            N4H takes a systems approach to implementing preventative One Health through demonstrating evidence, operationalizing actions, enabling capacity and sustaining collaboration.
          </p>
        </div>
      </ImageBand>

      <ContentSection bg="white">
        <h2 className="js-fade home-section-title">Our Projects</h2>
        <div className="home-projects-stack">
          <ImageTextRow imageUrl={home.phase1Home} alt="Glowing globe in hands" imagePosition="left">
            <h3 className="js-fade">Phase 1: Foundation and Learning</h3>
            <p className="body-text js-fade" style={{ marginBottom: '2.5rem' }}>
              Initial countries that were selected through the expression of interest focused on building systems, testing approaches, and generating evidence to inform action.
            </p>
            <Link to="/phase1" className="btn btn-primary btn--arrow js-fade" id="home-phase1-btn">Phase 1 Countries</Link>
          </ImageTextRow>
          <ImageTextRow imageUrl={home.phase2Home} alt="Tropical Island" imagePosition="right">
            <h3 className="js-fade">Phase 2: Expansion and Scale</h3>
            <p className="body-text js-fade" style={{ marginBottom: '2.5rem' }}>
              Expanding to additional countries, building on lessons learned to scale impact and strengthen national and regional systems.
            </p>
            <Link to="/phase2" className="btn btn-primary btn--arrow js-fade" id="home-phase2-btn">Phase 2 Countries</Link>
          </ImageTextRow>
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <div className="home-centered-block">
          <h2 className="js-fade">Our Scoping Guide</h2>
          <p className="body-text js-fade home-centered-block__text">
            Our Scoping Guide provides a practical toolkit for implementing a systemic approach to pandemic risk reduction. It helps partners navigate complexity, work collaboratively, and design effective, context-specific actions.
          </p>
          <Link to="/resources/scoping-guide" className="btn btn-primary btn--arrow js-fade" id="home-scoping-guide-btn">
            Download now
          </Link>
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <div className="section-header-row js-fade">
          <h2>Upcoming Events</h2>
          <Link to="/resources/news" className="btn btn-outline btn--arrow nav-interactive">
            View all news
          </Link>
        </div>
        <div className="news-card-grid">
          {[
            {
              image: home.phase1Home,
              category: 'Events',
              title: 'CBD SBSTTA-28',
              date: 'July 27, 2026',
              readTime: '5 min read',
              href: 'https://sdg.iisd.org/events/cbd-sbstta-28/',
              external: true,
              id: 'event-sbstta28-btn',
            },
            {
              image: home.phase2Home,
              category: 'Events',
              title: 'CBD SBI 7',
              date: 'August 4, 2026',
              readTime: '6 min read',
              href: 'https://www.cbd.int/meetings/SBI-07',
              external: true,
              id: 'event-sbi7-btn',
            },
            {
              image: home.eventCop17,
              category: 'Events',
              title: 'CBD COP 17',
              date: 'October 19, 2026',
              readTime: '8 min read',
              href: 'https://www.cbd.int/meetings/COP-17',
              external: true,
              id: 'event-cop17-btn',
            },
          ].map((event) => (
            <NewsCard
              key={event.id}
              image={event.image}
              category={event.category}
              title={event.title}
              date={event.date}
              readTime={event.readTime}
              href={event.href}
              external={event.external}
              className="js-fade"
            />
          ))}
        </div>
      </ContentSection>

      <section className="subscribe-section subscribe-section--home">
        <div className="container subscribe-section__content">
          <h2 className="subscribe-section__title js-fade">Subscribe</h2>
          <p className="subscribe-section__description js-fade">
            Sign up with your email address to receive news and updates.
          </p>

          {subscribed ? (
            <div className="subscribe-section__success js-fade">
              Thank you! You have successfully subscribed to our newsletter.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="subscribe-section__form js-fade">
              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="subscribe-section__input"
              />
              <button type="submit" className="btn btn-primary subscribe-section__button">
                Sign Up
              </button>
            </form>
          )}

          <p className="subscribe-section__privacy js-fade">
            We respect your privacy.
          </p>
        </div>
      </section>
    </div>
  );
};
export default Home;
