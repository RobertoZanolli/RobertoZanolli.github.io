import { useRef, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';

export interface SlideItem {
  src: string;
  alt: string;
}

interface ImageSliderProps {
  label: string;
  slides: SlideItem[];
}

const SWIPE_THRESHOLD = 45;

export function ImageSlider({ label, slides }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const dragging = useRef(false);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    dragging.current = false;
    if (info.offset.x < -SWIPE_THRESHOLD) {
      handleNext();
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      handlePrev();
    }
  };

  const current = slides[currentIndex];
  const counterLabel = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    slides.length
  ).padStart(2, '0')}`;

  return (
    <div className="demo-slider">
      <span className="demo-label">{label}</span>
      <div className="slider-container">
        <div className="slider">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={current.src}
              className="slide"
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragStart={() => {
                dragging.current = true;
              }}
              onDragEnd={handleDragEnd}
            >
              <img src={current.src} alt={current.alt} draggable={false} />
            </motion.div>
          </AnimatePresence>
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
        <span className="slider-counter" aria-live="polite">
          {counterLabel}
        </span>
      </div>
    </div>
  );
}
