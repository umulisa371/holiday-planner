
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/images/image8.png",
  "/images/image9.png",
  "/images/image10.png",
  "/images/image11.png",
  "/images/image12.png",
];

export default function ImageSlider() {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((current) => (current + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentImage(
      (current) => (current - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextImage, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[450px] w-full overflow-hidden rounded-xl shadow-lg">
      <img
        src={images[currentImage]}
        alt="Travel destination"
        className="h-full w-full object-cover transition-all duration-700"
      />

      <button
        onClick={previousImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-[#c5a15d]"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-[#c5a15d]"
      >
        <ChevronRight size={28} />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setCurrentImage(index)}
            className={`h-2.5 w-2.5 rounded-full ${
              currentImage === index ? "bg-[#c5a15d]" : "bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
