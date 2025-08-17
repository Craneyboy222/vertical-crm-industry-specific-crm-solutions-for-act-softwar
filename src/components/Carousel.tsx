import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <button onClick={prevSlide} className="absolute left-0">Prev</button>
      <img src={images[currentIndex]} alt="carousel" className="w-full h-auto" />
      <button onClick={nextSlide} className="absolute right-0">Next</button>
    </div>
  );
};

export default Carousel;
