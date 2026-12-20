import { useState } from 'react';

export interface SlideItem {
  src: string;
  alt: string;
}

interface ImageSliderProps {
  label: string;
  slides: SlideItem[];
}

export function ImageSlider({ label, slides }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="demo-slider">
      <span className="demo-label">{label}</span>
      <div className="slider-container">
        <div
          className="slider"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide) => (
            <div className="slide" key={slide.src}>
              <img src={slide.src} alt={slide.alt} />
            </div>
          ))}
        </div>
        <button
          className="slider-btn prev"
          type="button"
          aria-label="Previous image"
          onClick={handlePrev}
        >
          ‹
        </button>
        <button
          className="slider-btn next"
          type="button"
          aria-label="Next image"
          onClick={handleNext}
        >
          ›
        </button>
      </div>
    </div>
  );
}
