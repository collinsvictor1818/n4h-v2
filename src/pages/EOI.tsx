import React from 'react';
import { Accordion } from '../components/Accordion';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';
import { ImageBand } from '../components/ImageBand';

export const EOI: React.FC = () => {
  const offers = [
    {
      title: 'Systems-Thinking',
      description: 'Use a systems-thinking approach to unpack complex, interdependent factors and find integrated, preventative solutions to tackle multiple environmental and health issues.',
    },
    {
      title: 'Funding',
      description: 'Participating organizations receive up to 2,250,000 USD in seed funding to scale up integrated, inclusive One Health approaches in their respective countries.',
    },
    {
      title: 'Collaboration',
      description: 'Work with a community of diverse global partners bringing expertise and experience for proactive, preventative action on the ground.',
    },
  ];

  const eligibility = [
    {
      title: 'Government Entities Only',
      text: 'The EOI is open only to governments, including sub-national governmental entities, as well as regional intergovernmental entities that represent multiple governments.',
    },
    {
      title: 'ODA Recipients List',
      text: 'The country, territory, or entity must be eligible to receive overseas development assistance (ODA) and therefore, listed under the DAC list of ODA Recipients.',
    },
    {
      title: 'New Partners Only',
      text: 'The country or regional intergovernmental entity must not have received funding through the first Expression of Interest process under Nature4Health.',
    },
  ];

  const timeline = [
    { date: '24 October 2024', event: 'Announcement of Phase II', details: 'Announced at CBD COP 16 in Cali, Colombia.' },
    { date: '10 January 2025', event: 'Accepting Applications', details: 'Application window officially opened.' },
    { date: '7 April 2025', event: 'Close of Applications', details: 'Applications closed at 23:59 EAT (UTC +3).' },
    { date: 'April - July 2025', event: 'Proposal Review', details: 'Secretariat and TAG review phase.' },
    { date: 'August 2025', event: 'Selection', details: 'Final selection and approval of country partners.' },
  ];

  const webinars = [
    {
      date: 'May 2025',
      sessions: [
        { lang: 'English I', type: 'YouTube Recording', url: 'https://youtu.be/9eH9uUkErIU' },
        { lang: 'Spanish', type: 'YouTube Recording', url: 'https://youtu.be/pOSMcPXbeX0' },
        { lang: 'French', type: 'YouTube Recording', url: 'https://youtu.be/IWd3I53lfoU' },
        { lang: 'English II', type: 'Register Link', url: 'https://events.teams.microsoft.com/event/1a51d3a2-3b6d-4388-9f1e-5fa3f895d22b@0f9e35db-544f-4f60-bdcc-5ea416e6dc70' },
      ],
      slides: [
        { label: 'English Slides', url: '/s/2505_N4H_webinar_series3-ENG.pdf' },
        { label: 'French Slides', url: '/s/2505_N4H_webinar_series3-FR.pdf' },
        { label: 'Spanish Slides', url: '/s/3-N4H_WebinarSlides_ES-g3ja.pdf' },
      ],
    },
    {
      date: 'February 2025',
      sessions: [
        { lang: 'English I', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/1vm5bc8uixfq71b8j16zl/Informational-Webinar-Nature4Health-Phase-II-English-20250204_075452-Meeting-Recording.mp4?rlkey=6ijiyqnm6bwzgq1wvwb09dvsm&st=87g60p4h&dl=0' },
        { lang: 'Spanish', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/41l23uce1rihtci2sd76v/Informational-Webinar-Nature4Health-Phase-II-Spanish-20250204_144423-Meeting-Recording.mp4?rlkey=aecxjfnvcbcd78yzlygg9kzz2&st=ouekn0t3&dl=0' },
        { lang: 'French', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/9flhm2191xfmaztmndg6w/Informational-Webinar-Nature4Health-Phase-II-French-20250205_145848-Meeting-Recording.mp4?rlkey=saag2du0hs1a0as7mga9cjmyj&st=fh4thxwx&dl=0' },
        { lang: 'English II', type: 'Recording Download', url: 'https://we.tl/t-EB4SUmO8xs' },
      ],
      slides: [
        { label: 'English Slides', url: '/s/2-N4H-presentation-with-EOI-slides-ENG.pdf' },
        { label: 'French Slides', url: '/s/2-N4H-presentation-with-EOI-slides-FR.pdf' },
        { label: 'Spanish Slides', url: '/s/2-N4H-presentation-with-EOI-slides-ES.pptx' },
      ],
    },
    {
      date: 'November 2024',
      sessions: [
        { lang: 'Spanish', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/n7kds07ib5r9u2k1ymzuq/Informational-Webinar-Nature4Health-Phase-II-Spanish-20241125_150242-Meeting-Recording.mp4?rlkey=qwe1anlkuds8geoa9mh0q9qy0&st=eat5lgr2&dl=0' },
        { lang: 'English I', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/q8afh5eil7no1hwyscdis/Informational-Webinar-Nature4Health-Phase-II-English-20241126_075907-Meeting-Recording.mp4?rlkey=6vc2vs4hd00k579n78brffmn3&st=u6ddiw7y&dl=0' },
        { lang: 'French', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/8pg539kcfifithy8rwur7/N4H_EOI_Informational_Webinar_French_-fran-ais-_2024_11_26.mp3?rlkey=rm3jio4h9ppf5hwn8ck5txz5w&st=igga3kit&dl=0' },
        { lang: 'English II', type: 'Recording Download', url: 'https://www.dropbox.com/scl/fi/gs8rvzl4prj0v87ywfnz3/Informational-Webinar-Nature4Health-Phase-II-English-II-20241127_145153-Meeting-Recording.mp4?rlkey=s6xc3b0kmgau9o6h3iudc0cbs&st=nqcpspxw&dl=0' },
      ],
      slides: [
        { label: 'English Slides', url: '/s/1-N4H-presentation-with-EOI-slides-ENG.pdf' },
        { label: 'French Slides', url: '/s/1-N4H-presentation-with-EOI-slides_FR.pdf' },
        { label: 'Spanish Slides', url: '/s/1-N4H-presentation-with-EOI-slides-SPA.pdf' },
      ],
    },
  ];

  const faqItems = [
    { question: 'When is the deadline for the application?', answer: 'The application window opened on 10 January 2025 and closed on 7 April 2025 at 23:59 EAT (23:59 UTC + 3). Applications are not accepted after this time.' },
    { question: 'What is the application process?', answer: 'Applicants completed and submitted their applications through the online Google form. Accompanying endorsement letters from ministries were uploaded directly in the Google form.' },
    { question: 'How do I open the application form?', answer: 'You need to sign in to your existing Google account or create a new one. This can be done with any of your email addresses, Gmail or otherwise.' },
    { question: 'Can I send other documents instead of the application package to be considered in the EOI?', answer: 'The Nature4Health Secretariat does not accept any additional documents other than the letters of endorsement, which are a required part of the application package.' },
    { question: 'Who may submit an EOI application?', answer: 'Only government focal points from countries which are OECD DAC eligible may submit applications. The submitting agent may represent any ministry, but it is expected that the accompanying letters of endorsement and commitment come from at least the Ministry of Health and the Ministry of Environment. If the submitting agency is another ministry, then an additional letter of endorsement is required to demonstrate support. Non-governmental agencies may provide technical assistance, but applications must reflect governmental priorities. Non-governmental entities and their representatives are NOT eligible to submit applications.' },
    { question: 'What kind of proposals will be accepted?', answer: 'Three types of proposals are accepted:\n\n1. Country proposals (national or sub-national): submitted by one eligible country.\n2. Multi-country proposals: submitted by a regional group connected by a common watershed, transboundary concern, or alliance.\n3. Regional Intergovernmental Entity proposal: submitted by a regional intergovernmental entity representing Member States, where the grant beneficiary is the entity itself (e.g., CARICOM, SADC, ASEAN).\n\nIn all cases, the lead country must be OECD DAC eligible.' },
    { question: 'Are there limits on how many applications can be submitted?', answer: 'Countries are strongly encouraged to submit a maximum of one single country proposal but may be included in any number of regional intergovernmental entity proposals. Evidence of coordination and coherence will be required when a country is involved in several proposals.' },
    { question: 'How will I know if the proposal I submitted has been successfully submitted?', answer: 'You will receive an acknowledgement email once the Google form is submitted. Should you have any queries, please reach out to info@nature4health.net.' },
    { question: 'How can I sign up for an information session?', answer: 'Nature4Health offered three virtual informational webinars in November 2024, February 2025, and May 2025. Video recordings and presentation slide decks are available for download on this page.' },
  ];

  return (
    <div className="eoi-page animate-fade-in">
      <SectionHero
        hero={pageAssets.eoi.hero}
        title="Phase II Expression of Interest"
        subtitle="Announced the second round of Nature for Health investments to scale up preventative One Health approaches globally."
      />

      <ContentSection bg="white">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
          <div>
            <h2>N4H Phase II Country Partner Announcement</h2>
            <p className="body-text" style={{ fontWeight: 600, marginBottom: '1rem' }}>
              Nature4Health hosted a Side Event at CBD SBSTTA-27 to announce its Phase II partners:
            </p>
            <ul className="plain-list">
              <li><strong>Where:</strong> CBD SBSTTA-27 in Panama City, Panama</li>
              <li><strong>When:</strong> Tuesday 21st October at 18:15 in Plenary Hall, Atlapa Convention Center</li>
              <li><strong>What:</strong> Six newly selected N4H Phase II project partners were introduced, discussing their priorities for upstream pandemic prevention.</li>
            </ul>
          </div>
          <div className="body-text">
            <p style={{ fontWeight: 600 }}>
              There are no healthy people, animals or plants without a healthy environment. From the air we breathe to the water we drink, from the animals we interact with, to the ecosystems we depend on, nature provides us with the foundation to live healthy lives.
            </p>
            <p>
              N4H promotes country-led, preventative policies and investments in nature that help to reduce health risks. The overall focus of N4H is to address the environmental determinants of health and to strengthen the integration of the environment in the One Health approach.
            </p>
          </div>
        </div>
      </ContentSection>

      <ContentSection bg="grey">
        <h2>What We Offer</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          {offers.map((offer, idx) => (
            <div key={idx}>
              <h3>{offer.title}</h3>
              <p className="body-text">{offer.description}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="white">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
          <div>
            <h2>Eligibility Criteria</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
              {eligibility.map((el, idx) => (
                <div key={idx}>
                  <h3 style={{ fontSize: '1.1rem' }}>{el.title}</h3>
                  <p className="body-text">{el.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2>EOI Timeline</h2>
            <ul className="plain-list" style={{ marginTop: '1.5rem', listStyle: 'none', paddingLeft: 0 }}>
              {timeline.map((step, idx) => (
                <li key={idx} style={{ marginBottom: '1.5rem', paddingLeft: '1rem', borderLeft: '3px solid var(--color-primary)' }}>
                  <strong style={{ color: 'var(--color-primary)', fontSize: '0.85rem', textTransform: 'uppercase' }}>{step.date}</strong>
                  <h3 style={{ fontSize: '1.05rem', margin: '0.25rem 0' }}>{step.event}</h3>
                  <p className="body-text" style={{ fontSize: '0.95rem' }}>{step.details}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ContentSection>

      <ImageBand imageUrl={pageAssets.eoi.birdsMigration} overlayOpacity={0.35} />

      <ContentSection bg="grey">
        <h2>Informational Webinars</h2>
        <p className="body-text" style={{ marginBottom: '2.5rem' }}>
          Access recorded sessions and presentation slide decks detailing the Phase II application process and criteria.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {webinars.map((webinar, idx) => (
            <div key={idx}>
              <h3>{webinar.date} Webinar Series</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Video &amp; Audio Recordings:</h4>
                  <ul className="plain-list">
                    {webinar.sessions.map((session, sIdx) => (
                      <li key={sIdx}>
                        <strong>{session.lang}:</strong>{' '}
                        <a href={session.url} target="_blank" rel="noopener noreferrer">{session.type}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Presentation Slides (PDF):</h4>
                  <ul className="plain-list">
                    {webinar.slides.map((slide, slIdx) => (
                      <li key={slIdx}>
                        <a href={slide.url} target="_blank" rel="noopener noreferrer">{slide.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection bg="white" narrow>
        <h2>EOI Frequently Asked Questions</h2>
        <div style={{ marginTop: '2rem' }}>
          <Accordion items={faqItems} />
        </div>
      </ContentSection>
    </div>
  );
};
export default EOI;
