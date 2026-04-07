import React from "react";
import { Fish, Calendar, User } from "lucide-react";
import articles from "../json/articles.json";

// Filter only Marine Life and Deep Sea category articles
const marineArticles = articles.filter((a) =>
  ["Marine Life", "Deep Sea"].includes(a.category),
);

const MarineLife = () => {
  return (
    <section id="MarineLife" className="py-16 bg-light-section">
      <div className="container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-primary/10 rounded-full p-3">
            <Fish className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-text-primary">Marine Life</h2>
            <p className="text-text-muted mt-0.5">
              Discover the incredible creatures of our oceans
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {marineArticles.map((article, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-md group cursor-pointer overflow-hidden border border-slate-100"
              style={{ isolation: "isolate" }}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {article.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-text-primary group-hover:text-primary transition-colors duration-200 mb-2">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-text-muted text-sm leading-relaxed">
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

export default MarineLife;
