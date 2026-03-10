import React, { useEffect, useRef, useState } from 'react';

const LazyLoadWrapper = ({ children }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '200px', // IMPORTANT for images inside sliders or flex rows
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: '100px', width: '100%' }}>
      {show ? children : null}
    </div>
  );
};

export default LazyLoadWrapper;
