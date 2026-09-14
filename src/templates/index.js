import ModernTemplate from "./ModernTemplate";
import MinimalTemplate from "./MinimalTemplate";
import { EditorialDarkTemplate, EditorialLightTemplate } from "./EditorialTemplate";
import PortfolioTemplate from "./PortfolioTemplate";
import BoldTemplate from "./BoldTemplate";
import TimelineTemplate from "./TimelineTemplate";
import CorporateTemplate from "./CorporateTemplate";
import ATSTemplate from "./ATSTemplate";

// `seo` powers each template's own dedicated landing page (see
// pages/TemplateLanding.jsx) — the /templates gallery card only needs
// `name`/`description`, but a per-template page needs more to say
// something specific instead of reading as a reskinned duplicate of the
// other 8. Adding a template here without a `seo` block still works (the
// landing page falls back to `description`), but it won't carry its own
// search-targeted keyword or "who it's for" copy until one is added —
// see the project-template-landing-pages memory for why every template
// is expected to get this treatment.
export const templates = [
  {
    id: "modern",
    name: "Modern Jade",
    description: "Dark sidebar profile with a clean, structured timeline.",
    component: ModernTemplate,
    seo: {
      accent: "jade",
      keyword: "modern resume template",
      metaDescription:
        "A free modern resume template with a dark sidebar profile and clean timeline layout. Live preview, one-click PDF export, no sign-up.",
      whoItsFor:
        "Built for candidates in tech, design, and product roles who want a resume that reads as current without tipping into flashy. The dark sidebar carries your photo, contact info, and skills, leaving the main column free for a clean, scannable work history.",
      features: [
        "Dark sidebar keeps contact info and skills visible without competing with your experience",
        "Single accent color (jade) instead of a busy multi-color palette",
        "Reads well both on screen and once exported to PDF",
      ],
    },
  },
  {
    id: "minimal",
    name: "Minimal Mono",
    description: "Quiet, single-column layout that puts the content first.",
    component: MinimalTemplate,
    seo: {
      accent: "ink",
      keyword: "simple resume template",
      metaDescription:
        "A free, simple single-column resume template with no sidebar or color blocking — just your content, clearly laid out. Free PDF export.",
      whoItsFor:
        "For anyone who'd rather the resume disappear and let the writing do the work — common advice for more traditional industries (finance, law, academia, government) where a plain, single-column layout is the safer default and parses cleanly in every applicant tracking system.",
      features: [
        "Single column — no sidebar, no columns for an ATS parser to misread",
        "Understated typography with no color blocking",
        "The template most likely to match what a recruiter already expects to see",
      ],
    },
  },
  {
    id: "portfolio",
    name: "Portfolio Navy",
    description: "Photo sidebar with a timeline of experience and card-style education.",
    component: PortfolioTemplate,
    seo: {
      accent: "violet",
      keyword: "creative resume template",
      metaDescription:
        "A free creative resume template with a navy photo sidebar and card-style layout — built for portfolio-driven roles. Free PDF export.",
      whoItsFor:
        "Suits candidates whose work has a visual or creative component — design, marketing, media — where a resume with some personality is expected rather than penalized, without going as far as a full graphic-design portfolio piece.",
      features: [
        "Navy photo sidebar built to carry a headshot alongside contact details",
        "Card-style education and certification entries instead of plain text rows",
        "More visual than a traditional template, still simple enough to parse cleanly",
      ],
    },
  },
  {
    id: "editorial-dark",
    name: "Editorial Onyx",
    description: "Bold numbered sections on a near-black background.",
    component: EditorialDarkTemplate,
    seo: {
      accent: "ink",
      keyword: "bold resume template",
      metaDescription:
        "A free bold resume template with numbered sections on a near-black background — for candidates who want a resume that stands out. Free PDF export.",
      whoItsFor:
        "For roles where being memorable matters — creative direction, brand, senior design — and a near-black background with confidently numbered sections signals intent rather than looking unfinished.",
      features: [
        "Numbered section labels (01, 02, 03...) instead of plain headings",
        "Near-black background with high-contrast white type",
        "Distinct enough to be remembered after a recruiter closes the tab",
      ],
    },
  },
  {
    id: "editorial-light",
    name: "Editorial Sand",
    description: "Bold numbered sections on a warm, paper-like background.",
    component: EditorialLightTemplate,
    seo: {
      accent: "gold",
      keyword: "elegant resume template",
      metaDescription:
        "A free elegant resume template with a warm, paper-like background and confident numbered sections. Free PDF export, no sign-up.",
      whoItsFor:
        "The same structured, numbered layout as Editorial Onyx, in a warm paper-toned palette instead of near-black — for roles where a touch of design sensibility helps (editorial, publishing, architecture) but a dark background would read as too aggressive.",
      features: [
        "Warm, paper-like background instead of stark white or black",
        "Numbered section labels for a structured, magazine-style read",
        "Same confident layout as Editorial Onyx in a softer palette",
      ],
    },
  },
  {
    id: "bold",
    name: "Bold Coral",
    description: "A vivid color-block header with a photo that breaks the frame.",
    component: BoldTemplate,
    seo: {
      accent: "coral",
      keyword: "colorful resume template",
      metaDescription:
        "A free colorful resume template with a vivid coral header and a photo that breaks the frame. Free live preview and PDF export.",
      whoItsFor:
        "For candidates in marketing, sales, events, or hospitality — client-facing roles where a resume with real color and energy reads as a plus rather than unprofessional.",
      features: [
        "Full-width coral header block instead of a plain top margin",
        "Profile photo intentionally overlaps the header for a distinct first impression",
        "Color-coded skill categories instead of one flat list",
      ],
    },
  },
  {
    id: "timeline",
    name: "Timeline Slate",
    description: "A connected vertical timeline for experience and education.",
    component: TimelineTemplate,
    seo: {
      accent: "ink",
      keyword: "chronological resume template",
      metaDescription:
        "A free chronological resume template with a connected vertical timeline for experience and education. Free PDF export, no sign-up.",
      whoItsFor:
        "Best for a steady, linear career history where the progression itself is worth showing — the connected line between entries visually reinforces years of continuous growth in one direction, which is exactly what a reverse-chronological format is meant to communicate.",
      features: [
        "A visible connecting line runs through every entry, reinforcing career progression",
        "Works especially well for long, linear career histories",
        "Same reverse-chronological logic recruiters already expect, made visual",
      ],
    },
  },
  {
    id: "corporate",
    name: "Corporate Grid",
    description: "A structured, business-formal layout with a two-tone header.",
    component: CorporateTemplate,
    seo: {
      accent: "ink",
      keyword: "corporate resume template",
      metaDescription:
        "A free corporate resume template with a structured, business-formal layout and two-tone header. Free live preview and PDF export.",
      whoItsFor:
        "For finance, consulting, law, and other business-formal fields where a resume is expected to look precise and structured rather than expressive — the grid-based layout and muted two-tone header signal exactly that register.",
      features: [
        "Two-tone header separates identity from the skills panel at a glance",
        "Grid-based entry layout keeps dates and details strictly aligned",
        "Reads as business-formal without feeling as bare as a plain-text template",
      ],
    },
  },
  {
    id: "ats",
    name: "ATS Simple",
    description: "Plain, high-contrast, and built to parse cleanly in applicant tracking systems.",
    component: ATSTemplate,
    seo: {
      accent: "ink",
      keyword: "ats friendly resume template",
      metaDescription:
        "A free ATS-friendly resume template with a plain, high-contrast layout built to parse cleanly in applicant tracking systems. Free PDF export.",
      whoItsFor:
        "For any application going through a large company's applicant tracking system, where the priority isn't visual flair — it's making sure the software parsing your resume extracts your job titles, dates, and skills correctly the first time.",
      features: [
        "No columns, tables, or graphics — the layout ATS software parses most reliably",
        "High-contrast, plain-text-first design with no decorative elements to misread",
        "The safest default when you don't know what system a company is using",
      ],
    },
  },
];

export const getTemplate = (id) =>
  templates.find((t) => t.id === id) || templates[0];
