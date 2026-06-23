import React from 'react';

interface ImageBandProps {
  imageUrl: string;
  overlayOpacity?: number;
  children?: React.ReactNode;
}

export const ImageBand: React.FC<ImageBandProps> = ({
  imageUrl,
  overlayOpacity = 0.4,
  children,
}) => (
  <section
    className="image-band"
    style={{
      backgroundImage: `linear-gradient(rgba(27, 32, 26, ${overlayOpacity}), rgba(27, 32, 26, ${overlayOpacity})), url("${imageUrl}")`,
    }}
  >
    {children && (
      <div className="container image-band__content">{children}</div>
    )}
  </section>
);
