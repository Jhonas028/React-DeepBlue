import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-dark-section py-24 md:py-36 text-center">
      <div className="container flex flex-col items-center gap-6">
        {/* Badge */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
            Ocean Conservation Blog
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-white max-w-3xl mx-auto leading-tight">
          Discover the Secrets of the <span className="text-primary">Deep</span>
        </h1>

        {/* Subtext */}
        <p className="text-white/70 max-w-xl mx-auto text-base leading-relaxed">
          Exploring the mysteries of marine life, from the coral reefs to the
          abyssal plains. Join us in protecting our blue planet.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto mt-2">
          <button
            onClick={() => handleScroll("#articles")}
            className="btn btn--primary flex items-center justify-center gap-2 !rounded-full !px-8"
          >
            Start Reading <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleScroll("#expeditions")}
            className="btn flex items-center justify-center gap-2 !rounded-full !px-8 bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            Latest Issue
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
