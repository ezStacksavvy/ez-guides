import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Moon, Sun, Instagram } from "lucide-react";
import { guides, categories } from "../data/guides";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

export default function HomePage({ theme, toggleTheme }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  // Filter and sort guides
  const filteredGuides = guides
    .filter((guide) => {
      const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           guide.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || guide.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date) - new Date(a.date);
      } else {
        return new Date(a.date) - new Date(b.date);
      }
    });

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group" data-testid="logo-link">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-xl">ES</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-slate-900 dark:text-white">ezstacksavvy</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">HTML Guides</span>
              </div>
            </Link>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              <a
                href="https://www.instagram.com/ezstacksavvy/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                data-testid="instagram-link"
              >
                <Instagram className="w-5 h-5 text-slate-700 dark:text-slate-300" />
              </a>
              <Button
                onClick={toggleTheme}
                variant="ghost"
                size="icon"
                className="rounded-lg"
                data-testid="theme-toggle"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Master Web Development
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8">
            Comprehensive guides on HTML, CSS, and JavaScript. Learn from practical examples and build amazing web experiences.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative" data-testid="search-container">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 text-base bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              data-testid="search-input"
            />
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2" data-testid="category-filter">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500"
                  }`}
                  data-testid={`category-${category.toLowerCase()}`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2" data-testid="sort-filter">
              <span className="text-sm text-slate-600 dark:text-slate-400">Sort by:</span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 cursor-pointer"
                data-testid="sort-select"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4">
            <p className="text-sm text-slate-600 dark:text-slate-400" data-testid="results-count">
              {filteredGuides.length} {filteredGuides.length === 1 ? "guide" : "guides"} found
            </p>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredGuides.length === 0 ? (
            <div className="text-center py-16" data-testid="no-results">
              <p className="text-lg text-slate-600 dark:text-slate-400">
                No guides found. Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="guides-grid">
              {filteredGuides.map((guide) => (
                <Link
                  key={guide.id}
                  to={`/guide/${guide.id}`}
                  className="group"
                  data-testid={`guide-card-${guide.id}`}
                >
                  <div className="h-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300">
                    {/* Category Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                          guide.category === "HTML"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                            : guide.category === "CSS"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                        }`}
                        data-testid={`category-badge-${guide.id}`}
                      >
                        {guide.category}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400" data-testid={`read-time-${guide.id}`}>
                        {guide.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" data-testid={`title-${guide.id}`}>
                      {guide.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2" data-testid={`description-${guide.id}`}>
                      {guide.description}
                    </p>

                    {/* Date */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs text-slate-500 dark:text-slate-400" data-testid={`date-${guide.id}`}>
                        {formatDate(guide.date)}
                      </span>
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform" data-testid={`view-guide-${guide.id}`}>
                        View Guide →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/50 py-8 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <a
            href="https://www.instagram.com/ezstacksavvy/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-4"
            data-testid="footer-instagram-link"
          >
            <Instagram className="w-5 h-5" />
            <span className="font-medium">@ezstacksavvy</span>
          </a>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} ezstacksavvy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
