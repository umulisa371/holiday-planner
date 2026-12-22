
"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Minh Chau",
    description: "Rated by travelers on instagram",
    message:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
  },
  {
    name: "John Smith",
    description: "Rated by travelers on instagram",
    message:
      "Traveling with Holiday Planners was a wonderful experience. Everything was organized, and discovering new destinations was easy and enjoyable.",
  },
  {
    name: "Sarah Johnson",
    description: "Rated by travelers on instagram",
    message:
      "I had an amazing trip! The service was excellent, and I enjoyed every moment of the journey. I would happily travel with them again.",
  },
];

export default function Testimonials() {
  const [activeReview, setActiveReview] = useState(0);
  useEffect(() => {
  const interval = setInterval(() => {
    setActiveReview((current) => (current + 1) % reviews.length);
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const review = reviews[activeReview];

  return (
    <section className="grid min-h-[650px] grid-cols-1 md:grid-cols-[42%_58%]">

      {/* Left side */}
      <div className="relative flex min-h-[400px] flex-col justify-between bg-[#c5a15d] px-8 py-12 text-white md:px-16">
        <div>
          <p className="mb-6 border-l-4 border-white pl-3 text-xl">
            Testimonials
          </p>

          <h2 className="text-4xl leading-tight md:text-5xl">
            Customer <span className="font-bold">Reviews</span>
          </h2>
        </div>

        <div className="self-center text-[240px] font-serif font-bold leading-none md:text-[320px]">
          ”
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center bg-white px-8 py-16 md:px-20">
        <div className="max-w-2xl">

          {/* Stars */}
          <div className="mb-8 flex gap-2 text-[#c5a15d]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={28} fill="currentColor" />
            ))}
          </div>

          {/* Review */}
          <p className="mb-8 text-xl leading-relaxed text-gray-700 md:text-2xl">
            {review.message}
          </p>

          {/* Customer details */}
          <h3 className="font-serif text-3xl font-bold text-[#c5a15d]">
            {review.name}
          </h3>

          <p className="mt-2 text-gray-400">
            {review.description}
          </p>

          {/* Navigation dots */}
          <div className="mt-8 flex items-center gap-4">
            {reviews.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveReview(index)}
                aria-label={`Show review ${index + 1}`}
                aria-pressed={activeReview === index}
                className={`h-5 w-5 rounded-full border-2 border-[#c5a15d] transition-colors ${
                  activeReview === index
                    ? "bg-[#c5a15d]"
                    : "bg-white"
                }`}
              />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
