import React from "react";
import { Waves, Calendar, User, ChevronRight } from "lucide-react";
import articles from "../json/articles.json";

const conservationArticles = articles.filter(
  (a) => a.category === "Conservation",
);

const Conservation = () => {
  return (
    <section id="Conservation" className="py-16 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-primary/10 rounded-full p-3">
            <Waves className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-text-primary">Conservation</h2>
            <p className="text-text-muted mt-0.5">
              Protecting our oceans for future generations
            </p>
          </div>
        </div>

        {/* Horizontal Cards */}
        <div className="flex flex-col gap-6">
          {conservationArticles.map((article, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-md border md:w-150 border-slate-100 group cursor-pointer overflow-hidden flex flex-col md:flex-row"
              style={{ isolation: "isolate" }}
            >
              {/* Image */}
              <div className="relative h-52 md:h-auto md:w-64 shrink-0 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col justify-center">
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
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>

                {/* Read More */}
                <a className="text-primary text-sm font-medium flex items-center gap-1 hover:text-primary-dark transition-colors">
                  Read Story <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Conservation;
