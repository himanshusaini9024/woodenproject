import { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
  src: string;
  poster?: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLVideoElement, MouseEvent>) => void;
}

const LazyVideo = ({
  src,
  poster,
  className = '',
  onClick,
}: LazyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 } // load when 25% visible
    );

    if (videoRef.current) observer.observe(videoRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="object-cover h-full md:min-h-max w-full overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        // Only set poster when visible
        poster={isVisible ? poster : undefined}
        className={`h-auto w-auto object-cover ${className}`}
        onClick={onClick}
        title="Product Video"
        aria-hidden="true"
      >
        {isVisible && (
          <>
            <source src={src} type="video/mp4" />
            <track kind="captions" src="" label="Captions" default />
          </>
        )}
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default LazyVideo;
