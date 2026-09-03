import { Mail } from "lucide-react";
import Footer from "../components/Footer";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { useSEO } from "../hooks/useSEO";
import { LINKEDIN_URL, GITHUB_PROFILE_URL, CONTACT_EMAIL } from "../lib/author";

const sections = [
  {
    heading: "What we collect",
    body: "resumebuilder doesn't have accounts or logins. The resume content you type into the builder lives only in your browser's memory for the current session — it is never sent to or stored on our servers, and there's no database of resumes anywhere.",
  },
  {
    heading: "The optional AI feature",
    body: "If you use \"Match to a Job,\" the job description you paste and the relevant text from your resume are sent to our AI provider, Groq, to generate suggestions. That request is processed and discarded — we don't store it afterward. Your IP address is used only briefly, in memory, to prevent abuse (rate limiting), and is cleared automatically; it's never written to a database.",
  },
  {
    heading: "Analytics & cookies",
    body: "No cookie on this site is required for it to actually work — the banner shown on your first visit lets you choose \"Necessary Only\" or \"Accept All.\" Choosing \"Necessary Only\" sets no cookies at all; we don't measure anything. Choosing \"Accept All\" turns on Google Analytics (GA4), which tracks page views and one event — when you download a resume PDF, along with which template you used — plus your country, derived automatically from your IP address at an aggregate level (we don't see the address itself). You can change your choice at any time by clearing your browser's site data for resumebuilder, which brings the banner back.",
  },
  {
    heading: "Advertising",
    body: "resumebuilder does not currently display ads. If we add advertising in the future (for example, through Google AdSense), those ads may use cookies to show relevant content, and this policy will be updated to reflect that before it happens.",
  },
  {
    heading: "Children's privacy",
    body: "This site isn't directed at children under 13, and we don't knowingly collect information from them.",
  },
  {
    heading: "Changes to this policy",
    body: "If how we handle data changes, we'll update this page with a new effective date.",
  },
];

const Privacy = () => {
  useSEO({
    title: "Privacy Policy | resumebuilder",
    description:
      "How resumebuilder handles your data — what we collect, the optional AI feature, analytics cookies, and how to reach us.",
    path: "/privacy",
  });

  return (
    <div className="bg-surface min-h-screen">
      <article className="max-w-2xl mx-auto px-6 py-16 md:py-20">
        <h1 className="font-display font-extrabold text-ink text-3xl md:text-4xl leading-tight mb-5">
          Privacy Policy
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
              Questions about this policy? Reach out any time.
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

export default Privacy;
