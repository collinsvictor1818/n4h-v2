import React from 'react';

interface ContentSectionProps {
  bg?: 'white' | 'grey' | 'beige';
  narrow?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export const ContentSection: React.FC<ContentSectionProps> = ({
  bg = 'white',
  narrow = false,
  id,
  className = '',
  children,
}) => {
  const bgClass = bg === 'grey' ? 'bg-grey' : bg === 'beige' ? 'bg-beige' : 'bg-white';
  const containerClass = narrow ? 'container-sm' : 'container';

  return (
    <section id={id} className={`section content-section ${bgClass} ${className}`}>
      <div className={containerClass}>{children}</div>
    </section>
  );
};
