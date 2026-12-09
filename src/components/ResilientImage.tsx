import React, { useState } from 'react';
import type { ArtworkVariant } from '../config/studioConfig';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackVariant: ArtworkVariant;
  className?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackVariant,
  className = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <ArchitecturalVisual
        variant={fallbackVariant}
        label={alt}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
