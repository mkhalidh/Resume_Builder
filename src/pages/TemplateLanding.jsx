import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ChevronRight, Check } from "lucide-react";
import { templates } from "../templates";
import TemplatePreview from "../components/TemplatePreview";
import Footer from "../components/Footer";
import { useSEO, SITE_URL } from "../hooks/useSEO";

// Per-template accent — the one place each of the 9 pages is allowed to
// look different from its siblings. Kept off the primary CTA (that stays
// jade everywhere, matching the button people already know from the rest
// of the site) and used only for the eyebrow tag and the preview frame's
// glow, so it reads as "this page is about the coral template" without
// competing with the brand's actual action color.
const ACCENT = {
  jade: { tag: "bg-jade-50 text-jade-600", glow: "bg-jade/25", check: "text-jade" },
  coral: { tag: "bg-coral/10 text-coral", glow: "bg-coral/25", check: "text-coral" },
  violet: { tag: "bg-violet/10 text-violet", glow: "bg-violet/25", check: "text-violet" },
  gold: { tag: "bg-gold/15 text-ink/80", glow: "bg-gold/30", check: "text-gold" },
  ink: { tag: "bg-ink/5 text-ink/70", glow: "bg-ink/10", check: "text-ink/70" },
};

// Blog posts most relevant to *writing* the content that goes into any
// template — same three regardless of which template this is, since the
// writing advice doesn't change with the layout.
const READ_NEXT_SLUGS = [
  "resume-summary-that-doesnt-sound-generic",
  "action-verbs-to-replace-responsible-for",
  "only-resume-format-guide-you-need",
];

const ReadNextCard = ({ slug, title, excerpt, gradient }) => (
  <Link
    to={`/blog/${slug}`}
    className="group flex bg-white rounded-2xl border border-black/5 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
  >
    <div className={`w-2 shrink-0 bg-gradient-to-b ${gradient}`} />
    <div className="p-5">
      <h3 className="font-display font-semibold text-ink mb-1 leading-snug group-hover:text-jade-600 transition-colors">
        {title}
      </h3>
      <p className="font-body text-ink/60 text-sm leading-relaxed">{excerpt}</p>
    </div>
  </Link>
);

const OtherTemplateCard = ({ t }) => (
  <Link
    to={`/templates/${t.id}`}
    className="group block bg-white rounded-2xl border border-black/5 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
  >
    <div className="h-32 overflow-hidden bg-surface pointer-events-none">
      <TemplatePreview Template={t.component} scale={0.16} />
    </div>
    <div className="p-4">
      <p className="font-display font-semibold text-ink text-sm group-hover:text-jade-600 transition-colors">
        {t.name}
      </p>
    </div>
  </Link>
);

const TemplateLanding = () => {
  const { id } = useParams();
  const template = templates.find((t) => t.id === id);

  const seo = template?.seo;
  const accent = ACCENT[seo?.accent] || ACCENT.ink;

  useSEO({
    title: template
      ? `${seo?.keyword ? seo.keyword[0].toUpperCase() + seo.keyword.slice(1) : template.name} — Free, ATS-Friendly | resumebuilder`
      : undefined,
    description: seo?.metaDescription || template?.description,
    path: `/templates/${id}`,
    jsonLd: template
      ? {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${template.name} Resume Template`,
          description: seo?.metaDescription || template.description,
          url: `${SITE_URL}/templates/${id}`,
          isAccessibleForFree: true,
        }
      : null,
  });

  if (!template) {
    return <Navigate to="/templates" replace />;
  }

  const { component: Template, name, description } = template;
  const otherTemplates = templates.filter((t) => t.id !== id).slice(0, 3);
  const readNext = READ_NEXT_SLUGS.map((slug) =>
    ({
      "resume-summary-that-doesnt-sound-generic": {
        slug,
        title: "How to Write a Resume Summary That Doesn't Sound Generic",
        excerpt: "Skip the buzzwords — a simple formula for a summary that says something.",
        gradient: "from-violet to-violet/60",
      },
      "action-verbs-to-replace-responsible-for": {
        slug,
        title: "20 Action Verbs to Replace “Responsible For”",
        excerpt: "Small wording changes that make your bullet points read like accomplishments.",
        gradient: "from-indigo-400 to-indigo-600",
      },
      "only-resume-format-guide-you-need": {
        slug,
        title: "The Only Resume Format Guide You Actually Need",
        excerpt: "Reverse-chronological, functional, or hybrid? How to pick the right one.",
        gradient: "from-jade to-jade-600",
      },
    })[slug]
  );

  return (
    <div className="bg-surface min-h-screen">
      <div className="max-w-6xl mx-auto px-6 pt-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-body text-sm text-ink/50 mb-6">
          <Link to="/" className="hover:text-ink transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/templates" className="hover:text-ink transition-colors">Templates</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-ink/70 truncate">{name}</span>
        </nav>
        <Link
          to="/templates"
          className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-ink/60 hover:text-ink transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          All templates
        </Link>
      </div>

      {/* Hero: the live template *is* the visual — no stock illustration
          stands in for it, since the thing itself is the most
          characteristic asset this page has. */}
      <section className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
          <div className="motion-safe:animate-[fade-up_0.5s_ease-out_both]">
            <span
              className={`inline-block font-body text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full mb-5 ${accent.tag}`}
            >
              Free Resume Template
            </span>
            <h1 className="font-display font-extrabold text-ink text-4xl md:text-5xl leading-[1.05] tracking-tight mb-5">
              {name} Resume Template
            </h1>
            <p className="font-body text-ink/60 text-lg leading-relaxed mb-8 max-w-md">
              {seo?.whoItsFor || description}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={`/builder?template=${id}`}
                className="font-body font-semibold bg-jade text-white px-7 py-3.5 rounded-full hover:bg-jade/90 transition-colors"
              >
                Use This Template
              </Link>
              <Link
                to="/templates"
                className="font-body font-medium text-ink/60 hover:text-ink transition-colors text-sm"
              >
                Compare all 9 templates
              </Link>
            </div>
          </div>

          <div className="relative motion-safe:animate-[fade-up_0.6s_ease-out_0.1s_both]">
            <div
              aria-hidden="true"
              className={`absolute -inset-8 rounded-[3rem] blur-3xl ${accent.glow} opacity-60`}
            />
            <div className="relative h-[480px] md:h-[560px] overflow-hidden bg-white rounded-3xl shadow-xl shadow-ink/10 pointer-events-none">
              {/* CSS transform:scale doesn't shrink the element's layout
                  box, only its painted size — so centering this with flex
                  would center the pre-scale 900px box, not the ~504px
                  visual result. Giving the wrapper that exact scaled
                  width and letting mx-auto center *that* is what actually
                  centers the visible preview. */}
              <div className="mx-auto" style={{ width: 900 * 0.56 }}>
                <TemplatePreview Template={Template} scale={0.56} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {seo?.features && (
        <section className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
          <h2 className="font-display font-semibold text-ink text-xl mb-6">
            What makes this one different
          </h2>
          <ul className="grid sm:grid-cols-3 gap-6">
            {seo.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check className={`w-4 h-4 shrink-0 mt-1 ${accent.check}`} strokeWidth={3} />
                <span className="font-body text-ink/70 text-sm leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
        <h2 className="font-display font-semibold text-ink text-xl mb-6">
          Write the content that goes in it
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {readNext.map((post) => (
            <ReadNextCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 md:pb-28">
        <h2 className="font-display font-semibold text-ink text-xl mb-6">
          Or try a different layout
        </h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {otherTemplates.map((t) => (
            <OtherTemplateCard key={t.id} t={t} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TemplateLanding;
