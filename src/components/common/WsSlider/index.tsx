import React, { useState, useEffect, useRef } from 'react';
import styles from './style.module.scss';

interface WsSliderProps {
  infinite?: boolean;
  speed?: number;
  slidesToShow?: number;
  slidesToScroll?: number;
  prevButtonLabel?: React.ReactNode;
  nextButtonLabel?: React.ReactNode;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  slides: React.ReactNode[];
}

const WsSlider: React.FC<WsSliderProps> = ({
  infinite = true,
  // speed = 500,
  slidesToShow = 1,
  slidesToScroll = 1,
  prevButtonLabel = 'Previous',
  nextButtonLabel = 'Next',
  autoPlay = false,
  autoPlayInterval = 3000,
  slides,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slideCount = slides.length;
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    if (autoPlay) {
      intervalId = setInterval(goToNextSlide, autoPlayInterval);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [
    autoPlay,
    autoPlayInterval,
    currentSlide,
    slideCount,
    slidesToScroll,
    infinite,
  ]);

  const updateBufferSlides = (current: number) => {
    const newBufferSlides: React.ReactNode[] = [];
    const start =
      current - slidesToShow < 0
        ? slideCount + (current - slidesToShow)
        : current - slidesToShow;
    for (
      let i = start;
      i < start + slidesToShow + (slidesToScroll > 1 ? slidesToScroll : 0);
      i++
    ) {
      const index = i % slideCount;
      newBufferSlides.push(slides[index]);
    }
    // setBufferSlides(newBufferSlides);
  };

  const goToNextSlide = () => {
    let nextSlide = currentSlide + slidesToScroll;
    if (nextSlide >= slideCount) {
      if (infinite) {
        nextSlide = nextSlide % slideCount;
        updateBufferSlides(nextSlide);
      } else {
        nextSlide = slideCount - 1;
      }
    }
    setCurrentSlide(nextSlide);
  };

  const goToPrevSlide = () => {
    let prevSlide = currentSlide - slidesToScroll;
    if (prevSlide < 0) {
      if (infinite) {
        prevSlide = slideCount + prevSlide;
        updateBufferSlides(prevSlide);
      } else {
        prevSlide = 0;
      }
    }
    setCurrentSlide(prevSlide);
  };

  return (
    <div className={`${styles['slider-container']}`}>
      <div
        className={`${styles['slider-wrapper']}`}
        style={{
          transform: `translateX(-${currentSlide * (100 / slidesToShow)}%)`,
        }}
        ref={sliderRef}
      >
        {slides.map((slide, index) => (
          <div key={index} className={`${styles['slide']}`}>
            {slide}
          </div>
        ))}

        {/* {infinite &&
          slides.map((slide, index) => (
            <div key={`buffer-${index}`} className={`${styles['slide']}`}>
              {slide}
            </div>
          ))} */}
      </div>
      {slideCount > slidesToShow && (
        <>
          <button
            className={`${styles['prev-button']}`}
            onClick={goToPrevSlide}
          >
            {prevButtonLabel}
          </button>
          <button
            className={`${styles['next-button']}`}
            onClick={goToNextSlide}
          >
            {nextButtonLabel}
          </button>
        </>
      )}
    </div>
  );
};

export default WsSlider;
