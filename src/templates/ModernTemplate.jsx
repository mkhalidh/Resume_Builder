import { useCroppedPhoto } from "../hooks/useCroppedPhoto";
import { ContactLine } from "../components/ContactLine";
import { ProjectLinkBadge } from "../components/ProjectLinkBadge";

const ListBlock = ({ title, items }) => {
  if (!items?.some((item) => item)) return null;
  return (
    <div className="mb-8">
      <h3 className="text-jade text-xs font-body font-semibold tracking-widest uppercase mb-3">
        {title}
      </h3>
      <ul className="space-y-1.5">
        {items.map(
          (item, i) =>
            item && (
              <li key={i} data-print-entry className="text-white/80 text-sm font-body">
                {item}
              </li>
            )
        )}
      </ul>
    </div>
  );
};

const DEFAULT_SECTION_ORDER = ["experience", "projects", "education", "certifications"];

// Each section is its own component purely so the render order can be
// data-driven (data.sectionOrder) instead of fixed by source order — the
// JSX/styling inside each one is unchanged from before this was extracted.
const ExperienceSection = ({ data }) => (
  <section className="mb-10">
    <h2 className="font-display font-bold text-ink text-lg tracking-widest uppercase mb-6 pb-2 border-b-2 border-jade-50">
      Experience
    </h2>
    <div className="space-y-6">
      {data.experiences.map((exp, i) => (
        <div key={i} data-print-entry className="pl-4 border-l-2 border-jade-50">
          {exp.mainHeading && (
            <h3 className="font-display font-semibold text-ink text-base">
              {exp.mainHeading}
            </h3>
          )}
          {exp.companyName && (
            <p className="font-body text-jade text-sm">{exp.companyName}</p>
          )}
          {exp.date && (
            <p className="font-body text-ink/40 text-xs mb-2">{exp.date}</p>
          )}
          {exp.description && (
            <p className="font-body text-ink/70 text-sm leading-relaxed">
              {exp.description}
            </p>
          )}
        </div>
      ))}
    </div>
  </section>
);

const ProjectsSection = ({ data }) => {
  if (!data.projects?.some((p) => p.mainHeading)) return null;
  return (
    <section className="mb-10">
      <h2 className="font-display font-bold text-ink text-lg tracking-widest uppercase mb-6 pb-2 border-b-2 border-jade-50">
        Projects
      </h2>
      <div className="space-y-6">
        {data.projects.map(
          (project, i) =>
            project.mainHeading && (
              <div key={i} data-print-entry className="pl-4 border-l-2 border-jade-50">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold text-ink text-base">
                    {project.mainHeading}
                  </h3>
                  <ProjectLinkBadge href={project.link} className="text-jade" />
                </div>
                {project.date && (
                  <p className="font-body text-ink/40 text-xs mb-2">
                    {project.date}
                  </p>
                )}
                {project.description && (
                  <p className="font-body text-ink/70 text-sm leading-relaxed">
                    {project.description}
                  </p>
                )}
              </div>
            )
        )}
      </div>
    </section>
  );
};

const EducationSection = ({ data }) => (
  <section className="mb-10">
    <h2 className="font-display font-bold text-ink text-lg tracking-widest uppercase mb-6 pb-2 border-b-2 border-jade-50">
      Education
    </h2>
    <div className="space-y-6">
      {data.education.map((edu, i) => (
        <div key={i} data-print-entry className="pl-4 border-l-2 border-jade-50">
          {edu.mainHeading && (
            <h3 className="font-display font-semibold text-ink text-base">
              {edu.mainHeading}
            </h3>
          )}
          {edu.schoolName && (
            <p className="font-body text-jade text-sm">{edu.schoolName}</p>
          )}
          {edu.date && (
            <p className="font-body text-ink/40 text-xs">{edu.date}</p>
          )}
        </div>
      ))}
    </div>
  </section>
);

const CertificationsSection = ({ data }) => {
  if (!data.certifications?.some((c) => c.mainHeading)) return null;
  return (
    <section className="mb-10">
      <h2 className="font-display font-bold text-ink text-lg tracking-widest uppercase mb-6 pb-2 border-b-2 border-jade-50">
        Certifications &amp; Achievements
      </h2>
      <div className="space-y-6">
        {data.certifications.map(
          (cert, i) =>
            cert.mainHeading && (
              <div key={i} data-print-entry className="pl-4 border-l-2 border-jade-50">
                <h3 className="font-display font-semibold text-ink text-base">
                  {cert.mainHeading}
                </h3>
                {cert.issuer && (
                  <p className="font-body text-jade text-sm">{cert.issuer}</p>
                )}
                {cert.date && (
                  <p className="font-body text-ink/40 text-xs">{cert.date}</p>
                )}
              </div>
            )
        )}
      </div>
    </section>
  );
};

const SECTION_COMPONENTS = {
  experience: ExperienceSection,
  projects: ProjectsSection,
  education: EducationSection,
  certifications: CertificationsSection,
};

const ModernTemplate = ({ data, imageUrl }) => {
  const displayImageUrl = useCroppedPhoto(imageUrl);
  return (
    <div className="flex print:block print:bg-[linear-gradient(to_right,#16181D_280px,white_280px)] bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] overflow-hidden">
      {/* "Faux columns": the dark background is painted by this root
          container, not the sidebar box itself — a plain background on a
          normal block-flow box fragments across printed pages exactly as
          reliably as the main column's own background already does, and
          it's automatically as tall as the real content requires (no
          page-count guessing). Two earlier attempts at this — a
          position:fixed "repeat every page" div, and a fixed min-height
          on the sidebar itself — were both dropped: the fixed div
          silently stopped repeating once @page got a real margin
          (confirmed by generating and measuring actual PDF output), and a
          hardcoded min-height either undershoots (still-blank pages on
          long resumes) or overshoots (extra blank pages on short ones). */}
      {/* Sidebar. print:float-left keeps it out of the (now print:block)
          flow for layout purposes without reordering it in the PDF's text
          stream the way position:absolute did (confirmed: that put
          "Experience" ahead of the name/contact/skills in extracted text
          — backwards for ATS parsing). */}
      <div className="w-[280px] print:float-left bg-ink px-8 py-10 shrink-0">
        <img
          src={displayImageUrl}
          className="w-24 h-24 rounded-full object-cover border-4 border-jade mb-6"
          alt="profile"
        />
        <h1 className="font-display font-bold text-white text-2xl leading-tight mb-1">
          {data.name || "Muhammad Khalid Hussain"}
        </h1>
        <div className="mb-8">
          <p className="text-jade font-body text-sm mb-2">
            {data.designation || "Software Engineer"}
          </p>
          <ContactLine
            contact={data.contact}
            className="font-body text-xs text-white/60"
            separatorClassName="mx-2 text-white/30"
            linkClassName="hover:text-jade transition-colors"
          />
        </div>
        <ListBlock title="Skills" items={data.rightSidebar.skills} />
        <ListBlock title="Tools" items={data.rightSidebar.tools} />
        <ListBlock title="Languages/Frameworks" items={data.rightSidebar.languages} />
      </div>

      {/* Main. print:w-full + print:pl-[280px] replaces flex-1's sizing
          once the parent is print:block — this is what actually lets the
          browser paginate this column as ordinary flowing content across
          as many pages as needed, instead of treating it as one
          unbreakable flex item. */}
      <div className="flex-1 print:w-full print:pl-[280px] px-10 py-10">
        {(data.sectionOrder?.length ? data.sectionOrder : DEFAULT_SECTION_ORDER).map(
          (key) => {
            const SectionComponent = SECTION_COMPONENTS[key];
            return SectionComponent ? (
              <SectionComponent key={key} data={data} />
            ) : null;
          }
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
