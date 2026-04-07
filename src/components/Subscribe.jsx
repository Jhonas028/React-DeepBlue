import React, { useState } from "react";

const Subscribe = () => {
  const [email, setEmail] = useState("");

  return (
    <section
      id="newsletter"
      className="py-20 text-center relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0e7490 0%, #0f172a 100%)",
      }}
    >
      {/* Decorative blurred circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container relative z-10 flex flex-col items-center">
        {/* Title */}
        <h2 className="text-white mb-4">Dive Deeper</h2>

        {/* Description */}
        <p className="text-white/70 max-w-md text-base leading-relaxed mb-8">
          Join <span className="text-primary font-semibold">15,000+</span> ocean
          enthusiasts. Get the latest marine biology discoveries and
          conservation news delivered to your inbox weekly.
        </p>

        {/* Input + Button */}
        <div className="flex flex-col md:flex-row gap-3 w-full max-w-md">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-primary transition-colors text-sm"
          />
          <button className="btn btn--primary !w-full md:!w-auto !rounded-full !px-6 font-semibold">
            Subscribe
          </button>
        </div>

        {/* Fine print */}
        <p className="text-primary/70 text-xs mt-4">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Subscribe;
