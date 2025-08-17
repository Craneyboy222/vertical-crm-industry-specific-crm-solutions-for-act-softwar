import React from 'react';
import { CircularProgress } from '@material-ui/core';
import { useState } from 'react';

type ImageProps = {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
};

const Image: React.FC<ImageProps> = ({ src, alt, className, onError }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => {
    setLoading(false);
    setError(true);
    if (onError) onError();
  };

  return (
    <div className={className} aria-busy={loading} aria-label={alt}>
      {loading && <CircularProgress />}
      {!error ? (
        <img src={src} alt={alt} onLoad={handleLoad} onError={handleError} className="w-full h-auto" />
      ) : (
        <p className="text-red-500">Failed to load image</p>
      )}
    </div>
  );
};

export default Image;