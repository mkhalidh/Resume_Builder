import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Check, ChevronRight } from "lucide-react";
import { getPost, getRelatedPosts } from "../blog/posts";
import Footer from "../components/Footer";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { useSEO, SITE_URL } from "../hooks/useSEO";
import { AUTHOR_NAME, LINKEDIN_URL, GITHUB_PROFILE_URL } from "../lib/author";

// Post body text can embed a markdown-style [label](url) link — either an
// absolute https:// URL (external citation) or a /blog/... path (internal
// link to another post). External links open in a new tab; internal links
// use React Router's <Link> for SPA navigation.
const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g;

const renderWithLinks = (text) => {
  const parts = [];
  let lastIndex = 0;
  let match;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [label, href] = [match[1], match[2]];
    const linkClass =
      "text-jade-600 underline underline-offset-2 hover:text-jade-600/80";
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} to={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
        </a>
      )
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
};

const slugifyHeading = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  const related = post ? getRelatedPosts(slug) : [];

  useSEO({
    title: post ? `${post.title} | resumebuilder Blog` : undefined,
    description: post?.excerpt,
    path: `/blog/${slug}`,
    jsonLd: post
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.datePublished,
          author: {
            "@type": "Person",
            name: AUTHOR_NAME,
            url: LINKEDIN_URL,
          },
          publisher: { "@type": "Organization", name: "resumebuilder" },
          mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
        }
      : null,
  });

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const showToc = post.sections.length >= 3;

  return (
    <div className="bg-surface min-h-screen">
      <article className="max-w-2xl mx-auto px-6 py-16 md:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 font-body text-sm text-ink/50 mb-8"
        >
          <Link to="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/blog" className="hover:text-ink transition-colors">
            Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-ink/70 truncate">{post.title}</span>
        </nav>

        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-ink/60 hover:text-ink transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to blog
        </Link>

        <p className="font-body text-ink/40 text-xs uppercase tracking-wide mb-3">
          {post.readTime}
        </p>
        <h1 className="font-display font-extrabold text-ink text-3xl md:text-4xl leading-tight mb-5">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-10">
          <p className="font-body text-ink/50 text-sm">
            Written by <span className="text-ink/70">{AUTHOR_NAME}</span>
          </p>
          {post.datePublished && (
            <>
              <span className="text-ink/30">·</span>
              <p className="font-body text-ink/50 text-sm">
                {formatDate(post.datePublished)}
              </p>
            </>
          )}
          <div className="flex items-center gap-2">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammad Khalid Hussain on LinkedIn"
              className="text-ink/40 hover:text-ink transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammad Khalid Hussain on GitHub"
              className="text-ink/40 hover:text-ink transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {showToc && (
          <nav
            aria-label="Table of contents"
            className="mb-10 bg-white rounded-2xl border border-black/5 p-6"
          >
            <p className="font-display font-semibold text-ink text-sm mb-3">
              In this guide
            </p>
            <ol className="space-y-2">
              {post.sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${slugifyHeading(section.heading)}`}
                    className="font-body text-sm text-ink/60 hover:text-jade-600 transition-colors"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="space-y-8">
          {post.sections.map((section) => (
            <div key={section.heading}>
              <h2
                id={slugifyHeading(section.heading)}
                className="font-display font-semibold text-ink text-xl mb-3 scroll-mt-24"
              >
                {section.heading}
              </h2>
              {section.body && (
                <p className="font-body text-ink/70 leading-relaxed whitespace-pre-line">
                  {renderWithLinks(section.body)}
                </p>
              )}
              {section.list && (
                <ul className="mt-3 space-y-2">
                  {section.list.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-jade shrink-0 mt-1" />
                      <span className="font-body text-ink/70">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 bg-jade-50 rounded-2xl p-8 text-center">
          <p className="font-display font-semibold text-ink text-lg mb-2">
            Ready to put this into practice?
          </p>
          <p className="font-body text-ink/60 text-sm mb-5">
            Build a resume with these ideas in mind — free, no sign-up.
          </p>
          <Link
            to="/templates"
            className="inline-block font-body font-semibold bg-jade text-white px-6 py-3 rounded-full hover:bg-jade/90 transition-colors"
          >
            Start Building
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 pb-20">
          <h3 className="font-display font-semibold text-ink text-xl mb-6">
            More from the blog
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="flex bg-white rounded-2xl border border-black/5 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className={`w-28 shrink-0 bg-gradient-to-br ${p.gradient}`} />
                <div className="p-5">
                  <h4 className="font-display font-semibold text-ink mb-1.5 leading-snug">
                    {p.title}
                  </h4>
                  <p className="font-body text-ink/60 text-sm leading-relaxed">
                    {p.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default BlogPost;
