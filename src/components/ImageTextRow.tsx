import React from 'react';

interface ImageTextRowProps {
  imageUrl: string;
  alt: string;
  imagePosition?: 'left' | 'right';
  children: React.ReactNode;
}

export const ImageTextRow: React.FC<ImageTextRowProps> = ({
  imageUrl,
  alt,
  imagePosition = 'right',
  children,
}) => {
  const imageEl = (
    <div className="fluid-two-col__image image-zoom js-fade">
      <img src={imageUrl} alt={alt} />
    </div>
  );
  const textEl = <div className="fluid-two-col__text">{children}</div>;

  return (
    <div className="fluid-two-col">
      {imagePosition === 'left' ? (
        <>
          {imageEl}
          {textEl}
        </>
      ) : (
        <>
          {textEl}
          {imageEl}
        </>
      )}
    </div>
  );
};
