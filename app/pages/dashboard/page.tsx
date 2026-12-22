'use client'

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import AboutContent from "../../components/AboutContent";
import TravelSearch from "../../components/TravelSearch";
import Testimonials from "../../components/Testimonials";
import Footer from "../../components/Footer";
import Header from "../../components/header";

export default function Dashboard() {
  const slides = [
    {
      image: "/images/image1.png",
      title: "Enjoy the Travel with Holiday Planner",
      description: "Discover beautiful places and plan your perfect holiday.",
    },
    {
      image: "/images/image2.png",
      title: "Life is short and the world is wide",
      description: "Get started by exploring our holiday options!",
    },
    {
      image: "/images/image3.png",
      title: "Travel is the only thing you buy that makes you richer",
      description: "Find your next adventure with us.",
    },
    {
      image: "/images/image4.png",
      title: "Unforgettable Experiences Await",
      description: "Create lasting memories with our curated holiday packages.",
    },
    {
      image: "/images/image5.png",
      title: "Your Dream Holiday Awaits",
      description: "Plan the perfect getaway with our expertly crafted packages.",
    },
    {
      image: "/images/image6.png",
      title: "Make Every Moment Count",
      description: "Experience the world with our exclusive holiday deals.",
    },
    {
      image: "/images/image7.png",
      title: "Explore the World with Confidence",
      description: "Trust our experts to create the perfect holiday experience for you.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <main className="m-0 min-h-screen w-full flex flex-col p-0">
      <Header />

      <section className="relative h-[550px] w-full overflow-hidden">
        <img
          src={slides[currentSlide].image}
          alt="Holiday destination"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-bold text-white md:text-6xl">
            {slides[currentSlide].title}
          </h1>

          <p className="mt-4 text-lg text-white">
            {slides[currentSlide].description}
          </p>
        </div>

        <button
          onClick={previousSlide}
          className="absolute left-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-3 hover:bg-white"
          aria-label="Previous slide"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-3 hover:bg-white"
          aria-label="Next slide"
        >
          <ChevronRight size={28} />
        </button>
      </section>

      <TravelSearch />
      <AboutContent />
      <Testimonials />
      <Footer />
    </main>
  );
}
  
    