import { Mail } from "lucide-react";
import Footer from "../components/Footer";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { useSEO } from "../hooks/useSEO";
import {
  AUTHOR_NAME,
  LINKEDIN_URL,
  GITHUB_PROFILE_URL,
  CONTACT_EMAIL,
} from "../lib/author";

const About = () => {
  useSEO({
    title: "About | resumebuilder",
    description:
      "Why resumebuilder exists, and who built it — a free, ATS-friendly resume tool with no sign-up required.",
    path: "/about",
  });

  return (
    <div className="bg-surface min-h-screen">
      <article className="max-w-2xl mx-auto px-6 py-16 md:py-20">
        <h1 className="font-display font-extrabold text-ink text-3xl md:text-4xl leading-tight mb-5">
          About resumebuilder
        </h1>

        <div className="space-y-8">
          <div>
            <h2 className="font-display font-semibold text-ink text-xl mb-3">
              What this is
            </h2>
            <p className="font-body text-ink/70 leading-relaxed">
              resumebuilder is a free tool for putting together a polished,
              ATS-friendly resume — pick a template, fill it in, and export a
              PDF. No account, no sign-up, no paywall on the core builder.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-ink text-xl mb-3">
              Why it exists
            </h2>
            <p className="font-body text-ink/70 leading-relaxed">
              It started as a student project — most free resume builders
              either lock templates behind a paywall or produce a resume that
              doesn&apos;t actually parse well through applicant tracking systems.
              This one is meant to just get out of the way: clean templates
              that are ATS-friendly by default, and free to use end to end.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-ink text-xl mb-3">
              Built by
            </h2>
            <p className="font-body text-ink/70 leading-relaxed mb-4">
              {AUTHOR_NAME}, a student developer.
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

export default About;
