import React, { useState } from "react";
import { Search, X, Fish, Calendar, User, ChevronRight } from "lucide-react";
import articles from "../json/articles.json";

const Stories = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const query = searchQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query)
    );
  });

  return (
    <section id="Stories" className="py-16 bg-white">
      <div className="container">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-text-primary">Latest Stories</h2>
            <p className="text-text-muted mt-1">
              Curated insights from the frontlines of oceanography.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2 text-sm border border-slate-200 rounded-full outline-none focus:border-primary transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <p className="text-sm text-text-muted mb-6">
            Found {filteredArticles.length} results for{" "}
            <span className="font-medium">"{searchQuery}"</span>
          </p>
        )}

        {/* Empty State */}
        {filteredArticles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="bg-primary/10 rounded-full p-5">
              <Fish className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-text-primary">No stories found</h3>
            <p className="text-text-muted max-w-sm">
              We couldn't find any articles matching "{searchQuery}". Try
              searching for a different title or author, or clear your search to
              see all stories.
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="btn btn--primary !w-auto flex items-center gap-2 mt-2"
            >
              <X className="w-4 h-4" /> Clear Search
            </button>
          </div>
        ) : (
          /* Article Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <article
                key={index}
                className="bg-white group cursor-pointer overflow-hidden"
                style={{ isolation: "isolate" }}
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden rounded-3xl">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 rounded-3xl group-hover:scale-105 will-change-transform "
                  />
                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                    {article.category}
                  </span>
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
        )}
      </div>
    </section>
  );
};

export default Stories;
