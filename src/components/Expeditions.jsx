import React from "react";
import { ArrowRight, Calendar, User } from "lucide-react";
import articles from "../json/articles.json";

const expeditionArticles = articles.filter((a) => a.category === "Expeditions");

const Expeditions = () => {
  return (
    <section id="Expeditions" className="py-16 bg-dark-section">
      <div className="container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-primary/20 rounded-full p-3">
            <ArrowRight className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-white">Expeditions</h2>
            <p className="text-white/50 mt-0.5">
              Journeys to the most remote corners of the ocean
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expeditionArticles.map((article, index) => (
            <article
              key={index}
              className="relative rounded-xl overflow-hidden h-72 group cursor-pointer"
              style={{ isolation: "isolate" }}
            >
              {/* Background Image */}
              <img
                src={article.image}
                alt={article.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

              {/* Text at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-white/70 mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {article.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white mb-2 group-hover:text-primary transition-colors duration-200">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-white/70 text-sm leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expeditions;
