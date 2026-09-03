import { Mail } from "lucide-react";
import Footer from "../components/Footer";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { useSEO } from "../hooks/useSEO";
import { LINKEDIN_URL, GITHUB_PROFILE_URL, CONTACT_EMAIL } from "../lib/author";

const sections = [
  {
    heading: "Using resumebuilder",
    body: "resumebuilder is a free tool for building and exporting a resume. There's no account or sign-up — by using the site, you agree to these terms.",
  },
  {
    heading: "Provided as-is",
    body: "The tool, templates, and any AI-generated suggestions are provided as-is, without warranty of any kind. AI suggestions in particular are a starting point, not professional career advice — review anything it generates before using it.",
  },
  {
    heading: "Your content",
    body: "The resume content you enter is yours. We don't claim any ownership over it, and as explained in our Privacy Policy, it isn't stored on our servers once you close the tab.",
  },
  {
    heading: "Acceptable use",
    body: "Don't use the site to abuse the AI feature (for example, high-volume automated requests), attempt to interfere with how the site runs, or use it for anything illegal.",
  },
  {
    heading: "Our content",
    body: "The site's design, code, and template layouts belong to resumebuilder. The articles on the blog may link out to other sites for reference — we aren't responsible for the content of external sites we link to.",
  },
  {
    heading: "Limitation of liability",
    body: "We aren't liable for outcomes related to your job search or how you use a resume built with this tool — it's a free utility, used at your own discretion.",
  },
  {
    heading: "Changes to these terms",
    body: "If these terms change, we'll update this page with a new effective date.",
  },
];

const Terms = () => {
  useSEO({
    title: "Terms of Service | resumebuilder",
    description:
      "The terms for using resumebuilder's free resume tool — what's provided as-is, acceptable use, and who owns what.",
    path: "/terms",
  });

  return (
    <div className="bg-surface min-h-screen">
      <article className="max-w-2xl mx-auto px-6 py-16 md:py-20">
        <h1 className="font-display font-extrabold text-ink text-3xl md:text-4xl leading-tight mb-5">
          Terms of Service
        </h1>
        <p className="font-body text-ink/50 text-sm mb-10">
          Last updated September 3, 2026
        </p>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display font-semibold text-ink text-xl mb-3">
                {section.heading}
              </h2>
              <p className="font-body text-ink/70 leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}

          <div>
            <h2 className="font-display font-semibold text-ink text-xl mb-3">
              Contact
            </h2>
            <p className="font-body text-ink/70 leading-relaxed mb-3">
              Questions about these terms? Reach out any time.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 font-body text-sm text-ink/60 hover:text-ink transition-colors"
              >
                <Mail className="w-4 h-4" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-ink/40 hover:text-ink transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-ink/40 hover:text-ink transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default Terms;
