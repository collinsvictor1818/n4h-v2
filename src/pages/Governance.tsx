import React from 'react';
import { governanceContent } from '../data/governanceContent';
import { pageAssets } from '../data/pageAssets';
import { SectionHero } from '../components/SectionHero';
import { ContentSection } from '../components/ContentSection';

const partnerLogoKey: Record<string, keyof typeof pageAssets.governance.partnerLogos> = {
  BMUV: 'BMUV',
  'Secretariat of the CBD': 'CBD',
  UNDP: 'UNDP',
  'UN Environment Programme': 'UNEP',
  WOAH: 'WOAH',
  WHO: 'WHO',
  IUCN: 'IUCN',
};

export const Governance: React.FC = () => {
  const { hero, partners, steeringCommittee, tag, mptfo, secretariat } = governanceContent;

  return (
    <div className="governance-page animate-fade-in">
      <SectionHero
        hero={pageAssets.governance.hero}
        title={hero.subtitle}
      />

      <ContentSection bg="white" narrow>
        <h2>Governance</h2>
        <p className="body-text">
          N4H operates under transparent, multi-stakeholder governance structures designed to ensure
          accountability, scientific rigor, and community-centered action.
        </p>
      </ContentSection>

      <ContentSection id="partners" bg="grey">
        <h2>N4H Partners</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {partners.map((partner, idx) => {
            const logoKey = partnerLogoKey[partner.name];
            const logoUrl = logoKey ? pageAssets.governance.partnerLogos[logoKey] : undefined;
            return (
              <div key={idx} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'start' }}>
                {logoUrl && (
                  <div style={{ maxWidth: '200px' }}>
                    <img src={logoUrl} alt={partner.name} style={{ width: '100%', height: 'auto' }} />
                  </div>
                )}
                <div>
                  <h3>{partner.name}</h3>
                  <p className="body-text">{partner.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ContentSection>

      <ContentSection id="steering-committee" bg="white">
        <h2>Steering Committee</h2>
        <p className="body-text" style={{ marginBottom: '2.5rem' }}>
          Composed of senior representatives from each partner organization, the Steering Committee
          guides and oversees the strategic direction, priorities, and funding of the N4H initiative.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {steeringCommittee.map((profile, idx) => (
            <div key={idx}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{profile.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                {profile.organization}
              </p>
              <p className="body-text" style={{ fontSize: '0.95rem' }}>{profile.bio}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="tag" bg="grey">
        <h2>Technical Advisory Group (TAG)</h2>
        <p className="body-text" style={{ marginBottom: '2.5rem' }}>
          The TAG provides independent, expert technical and strategic advice to the N4H Steering Committee.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {tag.map((profile, idx) => (
            <div key={idx}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                {profile.name}
                {profile.isChair && <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: 'var(--color-primary)' }}>Chair</span>}
                {profile.isCoChair && <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: 'var(--color-primary)' }}>Co-Chair</span>}
              </h3>
              {profile.organization && (
                <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.25rem' }}>
                  {profile.organization}
                </p>
              )}
              {profile.region && (
                <p style={{ fontSize: '0.85rem', color: 'var(--color-grey-600)', marginBottom: '0.5rem' }}>{profile.region}</p>
              )}
              <p className="body-text" style={{ fontSize: '0.95rem' }}>{profile.bio}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="mptf" bg="white" narrow>
        <h2>{mptfo.title}</h2>
        <p className="body-text">{mptfo.description}</p>
      </ContentSection>

      <ContentSection id="secretariat" bg="grey" narrow>
        <h2>{secretariat.title}</h2>
        <p className="body-text">{secretariat.description}</p>
      </ContentSection>
    </div>
  );
};
export default Governance;
