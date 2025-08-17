import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoplay = false, loop = false, muted = false, className }) => {
  return (
    <video
      className={className}
      src={src}
      controls={controls}
      autoPlay={autoplay}
      loop={loop}
      muted={muted}
      aria-label="Video player"
    />
  );
};

export default Video;