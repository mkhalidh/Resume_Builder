import { useMemo, useState, useRef, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { useSearchParams, Link } from "react-router-dom";
import ResumeForm from "../components/form/ResumeForm";
import JobMatchPanel from "../components/JobMatchPanel";
import { getTemplate } from "../templates";
import { useSEO } from "../hooks/useSEO";

// Templates are built assuming a fixed desktop-width page (fixed sidebar/column
// widths in px), so on a narrow phone screen they'd otherwise just squish into
// whatever the viewport width is. Rendering at this native width and shrinking
// with CSS zoom (which — unlike transform: scale — affects layout, so the
// wrapper naturally collapses to the right size) keeps the exact same
// proportions as the desktop preview, just smaller.
const PREVIEW_NATIVE_WIDTH = 900;

const Builder = () => {
  const [searchParams] = useSearchParams();
  const template = getTemplate(searchParams.get("template"));
  const Template = template.component;

  useSEO({
    title: `Build Your Resume with the ${template.name} Template | resumebuilder`,
    description:
      "Fill in a simple form, watch your resume update live, then export a polished PDF in one click. Free, no sign-up required.",
    path: "/builder",
  });

  const [resumeData, setResumeData] = useState({
    name: "",
    designation: "",
    image: null,
    contact: { email: "", phone: "", linkedin: "", github: "" },
    experiences: [
      { mainHeading: "", companyName: "", date: "", description: "" },
    ],
    projects: [{ mainHeading: "", date: "", description: "", link: "" }],
    education: [{ mainHeading: "", schoolName: "", date: "" }],
    certifications: [{ mainHeading: "", issuer: "", date: "" }],
    sectionOrder: ["experience", "projects", "education", "certifications"],
    rightSidebar: { skills: [""], tools: [""], languages: [""] },
  });

  const previewWrapperRef = useRef(); // Measures available width for scaling
  const [scale, setScale] = useState(1);
  const [showJobMatch, setShowJobMatch] = useState(false);

  useLayoutEffect(() => {
    const el = previewWrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      setScale(width > 0 ? Math.min(width / PREVIEW_NATIVE_WIDTH, 1) : 1);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const imageUrl = useMemo(
    () =>
      resumeData.image ? URL.createObjectURL(resumeData.image) : "/photo.png",
    [resumeData.image]
  );

  const handleFormSubmit = (values) => {
    // React batches this update and re-renders asynchronously by default —
    // if "Download Resume" gets clicked quickly after "Update Preview", the
    // download could start before the DOM actually reflects the new data,
    // capturing a stale or half-updated resume (confirmed: this produced
    // both a near-empty capture and a partially-old one in testing).
    // flushSync forces the re-render to complete synchronously before this
    // handler returns, so any later click is guaranteed to see current data.
    flushSync(() => {
      setResumeData(values);
    });
  };

  const handleDownload = () => {
    // Suggests a sensible default filename in the browser's print/save
    // dialog — most browsers derive it from document.title. Restored via
    // afterprint rather than right after window.print() returns, since some
    // browsers show the dialog asynchronously (the call itself returns
    // immediately, before the user has actually saved or cancelled).
    const previousTitle = document.title;
    document.title = resumeData.name ? `${resumeData.name} Resume` : "Resume";
    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };
    window.addEventListener("afterprint", restoreTitle);

    // Real browser print instead of a canvas screenshot — prints exactly
    // what's already on screen (same fonts, same layout engine, real
    // multi-page flow via the @media print rules in index.css), so this
    // class of formatting/size bug can't happen the way it did with the
    // old html2canvas + jsPDF pipeline.
    window.print();

    // The actual conversion for this app — GA4 doesn't count anything as a
    // "key event" unless a real event fires for it (page_view alone won't
    // do), so this is what gets marked as the key event in GA4 admin.
    if (typeof window.gtag === "function") {
      window.gtag("event", "resume_download", {
        template_name: template.name,
      });
    }
  };

  return (
    <div className="bg-surface min-h-screen overflow-x-hidden print:bg-white print:min-h-0">
      <div className="print:hidden flex flex-col justify-center items-center pt-14 pb-8 px-6">
        <p className="font-body text-jade text-sm font-medium mb-2">
          {template.name} template ·{" "}
          <Link to="/templates" className="underline hover:no-underline">
            change
          </Link>
        </p>
        <h1 className="font-display font-extrabold text-4xl text-ink mb-8">
          Build your resume
        </h1>
        <div className="w-full max-w-3xl">
          <ResumeForm onSubmit={handleFormSubmit} />
        </div>
      </div>

      <div className="print:hidden flex justify-center gap-3 my-4">
        <button
          onClick={handleDownload}
          className="font-body font-semibold bg-jade text-white px-7 py-3.5 rounded-full hover:bg-jade/90 transition-colors"
        >
          Download Resume
        </button>
        <button
          onClick={() => setShowJobMatch((v) => !v)}
          className="font-body font-semibold text-jade border border-jade px-7 py-3.5 rounded-full hover:bg-jade-50 transition-colors"
        >
          {showJobMatch ? "Hide Job Match" : "Match to a Job"}
        </button>
      </div>

      {showJobMatch && (
        <div className="print:hidden flex justify-center px-6 mb-4">
          <div className="w-full max-w-2xl">
            <JobMatchPanel resumeData={resumeData} />
          </div>
        </div>
      )}

      {/* Resume Preview shown to the user — zoomed to fit the screen.
          This same DOM node is what gets printed: in print, the wrappers
          below go display:contents (stop imposing any box of their own)
          so .resume-print-area flows as ordinary page content instead of
          being constrained by their centering/padding, and its own print
          rules in index.css reset zoom/width back to a true A4 page. */}
      <div className="print:contents flex justify-center px-6 pb-16">
        <div ref={previewWrapperRef} className="print:contents w-full max-w-4xl">
          <div
            className="resume-print-area"
            style={{ width: PREVIEW_NATIVE_WIDTH, zoom: scale }}
          >
            <Template data={resumeData} imageUrl={imageUrl} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
