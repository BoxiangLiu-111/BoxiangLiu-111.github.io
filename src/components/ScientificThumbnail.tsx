import React from 'react';

interface ThumbnailProps {
  type: 'pam' | 'drivetrain' | 'throughwater' | 'dpr' | 'dtf' | 'endoscopy';
  title: string;
}

const thumbnailFiles: Record<ThumbnailProps['type'], string> = {
  pam: 'vaschat.webp',
  drivetrain: 'cg-cotr-revised.svg',
  throughwater: 'cfsrnet.webp',
  dpr: 'dpr-net.svg',
  dtf: 'dtf-net.svg',
  endoscopy: 'or-pae.webp',
};

export const ScientificThumbnail: React.FC<ThumbnailProps> = ({ type, title }) => (
  <img
    src={`${import.meta.env.BASE_URL}assets/publications/${thumbnailFiles[type]}`}
    alt={title}
    width={1600}
    height={800}
    loading="lazy"
    decoding="async"
    className="block w-full h-auto"
  />
);
