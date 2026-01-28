import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Moon, Sun, Instagram, Calendar, Clock } from "lucide-react";
import { guides } from "../data/guides";
import { Button } from "../components/ui/button";

// Import individual guide content
import HtmlSemanticElements from "../guides/html-semantic-elements";
import CssFlexboxComplete from "../guides/css-flexbox-complete";
import JavascriptAsyncAwait from "../guides/javascript-async-await";
import HtmlFormsAdvanced from "../guides/html-forms-advanced";
import MeetingNotesGuide from "../guides/meeting-notes-guide";

export default function GuidePage({ theme, toggleTheme }) {
  const { id } = useParams();
  const guide = guides.find((g) => g.id === id);

  if (!guide) {
    return <Navigate to="/" replace />;
  }

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Map guide IDs to their content components
  const guideComponents = {
    "html-semantic-elements": HtmlSemanticElements,
    "css-flexbox-complete": CssFlexboxComplete,
    "javascript-async-await": JavascriptAsyncAwait,
    "html-forms-advanced": HtmlFormsAdvanced,
    "meeting-notes-guide": MeetingNotesGuide,
  };

  const GuideContent = guideComponents[id];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group" data-testid="logo-link">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-xl">ES</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-slate-900 dark:text-white">ezstacksavvy</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">HTML Guides</span>
              </div>
            </Link>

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

      {/* Guide Content */}
      <article className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link to="/" data-testid="back-button">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Guides
            </Button>
          </Link>

          {/* Guide Header */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <span
                className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                  guide.category === "HTML"
                    ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                    : guide.category === "CSS"
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                    : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                }`}
                data-testid="guide-category"
              >
                {guide.category}
              </span>
              <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1" data-testid="guide-date">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(guide.date)}</span>
                </div>
                <div className="flex items-center gap-1" data-testid="guide-read-time">
                  <Clock className="w-4 h-4" />
                  <span>{guide.readTime}</span>
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4" data-testid="guide-title">
              {guide.title}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300" data-testid="guide-description">
              {guide.description}
            </p>
          </div>

          {/* Guide Body */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12" data-testid="guide-content">
            {GuideContent ? <GuideContent /> : <p>Guide content not available.</p>}
          </div>

          {/* Footer CTA */}
          <div className="mt-12 text-center">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Want more guides like this? Follow us on Instagram!
            </p>
            <a
              href="https://www.instagram.com/ezstacksavvy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              data-testid="footer-cta-instagram"
            >
              <Instagram className="w-5 h-5" />
              Follow @ezstacksavvy
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
