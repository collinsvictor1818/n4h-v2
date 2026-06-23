import React, { useState } from 'react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            style={{
              border: `1.5px solid ${isOpen ? 'var(--color-primary)' : 'var(--color-border)'}`,
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              transition: 'border-color 0.2s ease',
              backgroundColor: isOpen ? 'var(--color-primary-light)' : 'var(--color-white)',
            }}
          >
            <button
              id={`accordion-btn-${idx}`}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${idx}`}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.25rem 1.5rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              <span style={{
                fontWeight: 600,
                fontSize: '1rem',
                color: isOpen ? 'var(--color-primary-dark)' : 'var(--color-dark-accent)',
                lineHeight: 1.4,
                flex: 1,
              }}>
                {item.question}
              </span>
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '28px', height: '28px', flexShrink: 0,
                borderRadius: '50%',
                backgroundColor: isOpen ? 'var(--color-primary)' : 'var(--color-grey-200)',
                color: isOpen ? '#fff' : 'var(--color-grey-600)',
                transition: 'all 0.2s ease',
              }}>
                <svg
                  width="14" height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </span>
            </button>

            <div
              id={`accordion-panel-${idx}`}
              role="region"
              aria-labelledby={`accordion-btn-${idx}`}
              style={{
                maxHeight: isOpen ? '600px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.3s ease',
              }}
            >
              <p style={{
                padding: '0 1.5rem 1.5rem',
                fontSize: '0.95rem',
                color: 'var(--color-grey-700)',
                lineHeight: 1.75,
                margin: 0,
              }}>
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
