import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Menu,
  X,
  ChevronDown,
  UserCircle,
  AlignLeft,
  LayoutTemplate,
  Sparkles,
  Newspaper,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { getHubs } from "../blog/posts";
import WhatsNewModal from "./WhatsNewModal";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Templates", to: "/templates" },
  { label: "About", to: "/about" },
];

const GITHUB_REPO_URL = "https://github.com/mkhalidh/Resume_Builder";
const DEVELOPER_URL = "https://web-sepia-zeta-76e1668kme.vercel.app/";

// Icon + one-line description per content hub, shown in the Blog dropdown.
// Falls back to a generic entry for any future hub not listed here yet.
const HUB_META = {
  "Resume Summary & Objective": {
    icon: AlignLeft,
    description: "Write an opening that isn't generic",
  },
  "Resume Format & Templates": {
    icon: LayoutTemplate,
    description: "Pick the right structure for your career",
  },
  "Action Verbs & Word Choice": {
    icon: Sparkles,
    description: "Stronger words for your bullet points",
  },
};
const DEFAULT_HUB_META = { icon: Newspaper, description: "Read the guide" };

const hubs = getHubs();

const openSourceItems = [
  {
    icon: GithubIcon,
    label: "Contribute on GitHub",
    description: "Source code, issues & pull requests",
    href: GITHUB_REPO_URL,
  },
  {
    icon: UserCircle,
    label: "About the Developer",
    description: "Who built this and why",
    href: DEVELOPER_URL,
  },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [blogMenuOpen, setBlogMenuOpen] = useState(false);
  const [sourceMenuOpen, setSourceMenuOpen] = useState(false);
  const [mobileBlogOpen, setMobileBlogOpen] = useState(false);
  const [mobileSourceOpen, setMobileSourceOpen] = useState(false);
  const [showWhatsNew, setShowWhatsNew] = useState(false);
  const blogMenuRef = useRef(null);
  const sourceMenuRef = useRef(null);

  useEffect(() => {
    if (!blogMenuOpen && !sourceMenuOpen) return;
    const onClickOutside = (e) => {
      if (blogMenuRef.current && !blogMenuRef.current.contains(e.target)) {
        setBlogMenuOpen(false);
      }
      if (sourceMenuRef.current && !sourceMenuRef.current.contains(e.target)) {
        setSourceMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [blogMenuOpen, sourceMenuOpen]);

  return (
    <header className="print:hidden sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-jade flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-lg">
            <span className="text-ink">resume</span>
            <span className="text-jade">builder</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 ml-8 mr-auto">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="font-body text-sm font-medium text-ink/70 hover:text-ink transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}

          <div className="relative" ref={blogMenuRef}>
            <button
              type="button"
              onClick={() => setBlogMenuOpen((v) => !v)}
              aria-expanded={blogMenuOpen}
              className="flex items-center gap-1 font-body text-sm font-medium text-ink/70 hover:text-ink transition-colors whitespace-nowrap"
            >
              Blog
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${blogMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-xl border border-black/5 shadow-lg py-3 origin-top transition-all duration-150 ease-out ${
                blogMenuOpen
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              <p className="px-4 pb-2 font-body text-xs font-semibold text-ink/40 uppercase tracking-wide">
                Topics
              </p>
              {hubs.map((h) => {
                const { icon: Icon, description } =
                  HUB_META[h.hub] || DEFAULT_HUB_META;
                return (
                  <Link
                    key={h.slug}
                    to={`/blog/${h.slug}`}
                    onClick={() => setBlogMenuOpen(false)}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-surface transition-colors"
                  >
                    <span className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-ink/60" />
                    </span>
                    <span>
                      <span className="block font-body text-sm font-medium text-ink">
                        {h.hub}
                      </span>
                      <span className="block font-body text-xs text-ink/50">
                        {description}
                      </span>
                    </span>
                  </Link>
                );
              })}
              <div className="border-t border-black/5 mt-1 pt-2">
                <Link
                  to="/blog"
                  onClick={() => setBlogMenuOpen(false)}
                  className="block px-4 py-2 font-body text-sm font-medium text-jade-600 hover:bg-surface transition-colors"
                >
                  View all articles
                </Link>
              </div>
            </div>
          </div>

          <div className="relative" ref={sourceMenuRef}>
            <button
              type="button"
              onClick={() => setSourceMenuOpen((v) => !v)}
              aria-expanded={sourceMenuOpen}
              className="flex items-center gap-1 font-body text-sm font-medium text-ink/70 hover:text-ink transition-colors whitespace-nowrap"
            >
              Open Source
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${sourceMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-xl border border-black/5 shadow-lg py-3 origin-top transition-all duration-150 ease-out ${
                sourceMenuOpen
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              <p className="px-4 pb-2 font-body text-xs font-semibold text-ink/40 uppercase tracking-wide">
                Project
              </p>
              {openSourceItems.map(({ icon: Icon, label, description, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSourceMenuOpen(false)}
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-surface transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-ink/60" />
                  </span>
                  <span>
                    <span className="block font-body text-sm font-medium text-ink">
                      {label}
                    </span>
                    <span className="block font-body text-xs text-ink/50">
                      {description}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setShowWhatsNew(true)}
            className="font-body text-sm font-medium text-ink/50 hover:text-ink transition-colors whitespace-nowrap"
          >
            v{__APP_VERSION__} · Beta
          </button>
          <Link
            to="/templates"
            className="font-body font-medium text-sm bg-jade text-white px-5 py-2.5 rounded-full hover:bg-jade/90 transition-colors whitespace-nowrap shrink-0"
          >
            Create Resume
          </Link>
        </div>

        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setMobileBlogOpen(false);
            setMobileSourceOpen(false);
          }}
          className="md:hidden p-2 text-ink"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div
        className={`md:hidden bg-surface grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr] border-t border-black/5" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-y-auto overflow-x-hidden max-h-[calc(100vh-73px)]">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="font-body text-base text-ink/80 px-6 py-4 border-b border-black/5"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setMobileBlogOpen((v) => !v)}
              aria-expanded={mobileBlogOpen}
              className="flex items-center justify-between font-body text-base text-ink/80 px-6 py-4 border-b border-black/5"
            >
              Blog
              <ChevronDown
                className={`w-4 h-4 text-ink/40 transition-transform duration-300 ${mobileBlogOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                mobileBlogOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden flex flex-col bg-white">
                {hubs.map((h) => (
                  <Link
                    key={h.slug}
                    to={`/blog/${h.slug}`}
                    onClick={() => setOpen(false)}
                    className="font-body text-sm text-ink/60 px-6 py-3 border-b border-black/5"
                  >
                    {h.hub}
                  </Link>
                ))}
                <Link
                  to="/blog"
                  onClick={() => setOpen(false)}
                  className="font-body text-sm font-medium text-jade-600 px-6 py-3 border-b border-black/5"
                >
                  View all articles
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileSourceOpen((v) => !v)}
              aria-expanded={mobileSourceOpen}
              className="flex items-center justify-between font-body text-base text-ink/80 px-6 py-4 border-b border-black/5"
            >
              Open Source
              <ChevronDown
                className={`w-4 h-4 text-ink/40 transition-transform duration-300 ${mobileSourceOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                mobileSourceOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden flex flex-col bg-white">
                {openSourceItems.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-ink/60 px-6 py-3 border-b border-black/5"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 py-6 flex flex-col items-center gap-4">
            <Link
              to="/templates"
              onClick={() => setOpen(false)}
              className="w-full font-body font-semibold text-sm bg-jade text-white px-5 py-3.5 rounded-full text-center"
            >
              Create Resume
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setShowWhatsNew(true);
              }}
              className="font-body text-sm text-ink/40"
            >
              v{__APP_VERSION__} · Beta · What&apos;s New
            </button>
          </div>
        </div>
      </div>

      <WhatsNewModal open={showWhatsNew} onClose={() => setShowWhatsNew(false)} />
    </header>
  );
};

export default SiteHeader;
