import React from 'react';
import { Link } from 'react-router-dom';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';
import { NewsCard } from '../components/NewsCard';

const featuredNews = [
  {
    image: pageAssets.home.phase2Home,
    category: 'Phase II',
    title: 'Uzbekistan Scoping Phase Meeting',
    date: '2025',
    readTime: '4 min read',
    href: '/uzbekistan',
  },
  {
    image: pageAssets.home.phase1Home,
    category: 'Phase II',
    title: 'Bhutan Kickoff Meeting',
    date: '2025',
    readTime: '5 min read',
    href: '/bhutan',
  },
  {
    image: pageAssets.home.eventCop17,
    category: 'News',
    title: 'Announcing the second round of nature for health investments',
    date: '24 October 2024',
    readTime: '6 min read',
    href: '/eoi',
  },
];

export const News: React.FC = () => {
  const materials = [
    { title: 'N4H introductory animation', type: 'video' as const, youtubeId: '6k18DbLwfDg' },
    { title: 'An introduction to Nature for Health by its partner organisations', type: 'video' as const, youtubeId: '06RtUgS3wWo' },
    { title: 'N4H Brochure - Sept 2025', type: 'pdf' as const, url: '/s/2509_N4H_Brochure.pdf' },
    { title: 'N4H Case For Support', type: 'pdf' as const, url: '/s/FINAL_CASE-FOR-SUPPORT.pdf' },
  ];

  const newsGroups = [
    {
      category: 'Phase II announcements',
      items: [
        { title: 'Uzbekistan Scoping Phase Meeting', url: '/uzbekistan' },
        { title: 'Bhutan Kickoff Meeting', url: '/bhutan' },
        { title: 'Press release', url: '/s/MediaRelease_N4H_SE_SBSTTA-27.pdf', external: true },
        { title: 'CBD SBSTTA-27 Side Event | Panama City, Panama | 21 October 2025', url: 'https://www.cbd.int/side-events/6766', external: true },
      ],
    },
    {
      category: 'Phase II selection process',
      items: [
        { title: 'Informational Webinar: Nature4Health Phase II (Spanish), Online | 25 November 2024', url: 'https://events.teams.microsoft.com/event/c01ca1ba-a90c-4670-88f0-1f9c2ef8f3f9@0f9e35db-544f-4f60-bdcc-5ea416e6dc70', external: true },
        { title: 'Announcing the second round of nature for health investments | 24 October 2024', url: '/eoi' },
      ],
    },
    {
      category: 'Catalysing Action on Biodiversity and Health',
      items: [
        { title: 'CBD CoP16 - Biodiversity and Health Day | Cali, Colombia | 24 October 2024', url: 'https://www.cbd.int/conferences/2024/parallel-meetings/kmgbf-pavilion-health-day', external: true },
        { title: 'CBD SBSTTA-26 Side Event | Nairobi, Kenya | 17 May 2024', url: 'https://www.cbd.int/side-events/5390', external: true },
      ],
    },
    {
      category: 'Nature for Health (N4H) in Mongolia',
      items: [
        { title: 'Kick-off Workshop | Ulaanbaatar, Mongolia | 7-8 December 2023', url: 'https://rr-asia.woah.org/en/events/n4h-kick-off-workshop-in-mongolia/', external: true },
        { title: 'Scoping Phase Workshop 2 | Ulaanbaatar, Mongolia | 29-30 January 2024', url: 'https://rr-asia.woah.org/en/events/scoping-phase-workshop-2-n4h-in-mongolia/', external: true },
        { title: 'Scoping Phase Workshop 3 | Ulaanbaatar, Mongolia | 27 February - 1 March 2024', url: 'https://rr-asia.woah.org/en/events/scoping-phase-workshop-3-n4h-in-mongolia/', external: true },
      ],
    },
    {
      category: 'Unveiling the first N4H investments',
      items: [
        { title: 'CBD COP 15 Side Event | Montreal, Canada | 15 December 2022', url: '/s/N4H-Side-Event-COP15-15th-December.pdf', external: true },
        { title: 'Official Press Release: Multi-Partner Launch | 15 December 2022', url: '/s/Press-Release_N4H_FINAL-CLEARED.pdf', external: true },
        { title: 'COP 15 Side Event Meeting Report | December 2022', url: '/s/N4H-CBD-COP15-Meeting-Report.pdf', external: true },
      ],
    },
    {
      category: 'G7 Roundtable & Partner Briefings',
      items: [
        { title: 'G7 Roundtable Meeting Report | 2022', url: '/s/N4H-G7-summary7.pdf', external: true },
        { title: 'Becoming a Country Partner Webinar (Slide deck - English) | 2022', url: '/s/N4Hwebinars_slide_deckEN.pdf', external: true },
        { title: 'Becoming a Country Partner Webinar (Slide deck - French) | 2022', url: '/s/N4Hwebinars_slide_deckFR.pdf', external: true },
        { title: 'Becoming a Country Partner Webinar (Slide deck - Spanish) | 2022', url: '/s/N4Hwebinars_slide_deckSP.pdf', external: true },
      ],
    },
    {
      category: 'Pre-launch Announcements & Roundtables',
      items: [
        { title: 'IUCN Africa Protected Areas Congress (APAC) Side Event | Kigali, Rwanda | 18-23 July 2022', url: '/apac' },
        { title: 'Geneva Health Forum High Level Discussion on One Health (YouTube Video) | 3 May 2022', url: 'https://www.youtube.com/watch?v=vEqHFE94sPg', external: true },
        { title: 'CBD SBSTTA-24 Side Event: Fast-tracking One Health implementation (YouTube Video) | 15 March 2022', url: 'https://www.youtube.com/watch?v=TSK2JSJUdEY', external: true },
        { title: 'Media Announcement Event of new Nature for Health Fund (YouTube Video) | 3 March 2022', url: 'https://www.youtube.com/watch?v=nRYyHeVXYhw', external: true },
        { title: 'Press Release: 50 million Euros seed funding from German BMUV | 3 March 2022', url: 'https://www.cbd.int/doc/press/2022/pr-2022-03-03-health-en.pdf', external: true },
      ],
    },
  ];

  return (
    <div className="news-page">
      <SectionHero
        hero={pageAssets.news.hero}
        title="Media, News & Events"
      />

      <ContentSection bg="white" narrow>
        <p className="body-text js-fade">
          Nature for Health is part of a growing movement of individuals and organizations working to optimize the health of people, animals, and ecosystems. Here are collected resources from N4H, its partners, and the broader One Health community.
        </p>
      </ContentSection>

      <ContentSection bg="grey">
        <div className="section-header-row js-fade">
          <h2>What&apos;s going on</h2>
        </div>
        <div className="news-card-grid">
          {featuredNews.map((item, idx) => (
            <NewsCard
              key={idx}
              image={item.image}
              category={item.category}
              title={item.title}
              date={item.date}
              readTime={item.readTime}
              href={item.href}
              className="js-fade"
            />
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <h2 className="js-fade">N4H Project Briefings &amp; Media</h2>
        <div className="media-grid js-fade">
          {materials.map((mat, idx) =>
            mat.type === 'video' ? (
              <div key={idx} className="media-grid__item">
                <div className="video-embed">
                  <iframe
                    src={`https://www.youtube.com/embed/${mat.youtubeId}`}
                    title={mat.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <h3>{mat.title}</h3>
              </div>
            ) : (
              <div key={idx} className="media-grid__item">
                <h3>{mat.title}</h3>
                <a href={mat.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn--arrow nav-interactive">
                  Download
                </a>
              </div>
            )
          )}
        </div>
      </ContentSection>

      <ContentSection bg="white" narrow>
        <h2 className="js-fade">One Health Approach</h2>
        <p className="body-text js-fade">
          One Health is an integrated, unifying approach that aims to sustainably balance and optimize the health of people, animals and ecosystems. It recognizes the health of humans, domestic and wild animals, plants, and the wider environment (including ecosystems) are closely linked and inter-dependent. The approach mobilizes multiple sectors, disciplines and communities at varying levels of society to work together to foster well-being and tackle threats to health and ecosystems, while addressing the collective need for clean water, energy and air, safe and nutritious food, taking action on climate change, and contributing to sustainable development.
        </p>
        <div style={{ marginTop: '1.5rem' }}>
          <a
            href="https://www.who.int/groups/one-health-high-level-expert-panel"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn--arrow nav-interactive js-fade"
          >
            One Health High-Level Expert Panel (OHHLEP)
          </a>
        </div>
      </ContentSection>

      <ContentSection bg="grey" narrow>
        <h2 className="js-fade">News and events archive</h2>
        <div className="news-archive js-fade">
          {newsGroups.map((group, idx) => (
            <div key={idx} className="news-archive__group">
              <h3>{group.category}</h3>
              <ul className="plain-list">
                {group.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    {item.external || item.url.startsWith('http') ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="nav-interactive">{item.title}</a>
                    ) : (
                      <Link to={item.url} className="nav-interactive">{item.title}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ContentSection>
    </div>
  );
};
export default News;
