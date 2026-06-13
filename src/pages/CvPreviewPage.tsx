/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V4 */
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { CvFormData } from '@/pages/CvBuilderPage';

function splitHighlights(value: string): string[] {
  return value
    .split('\n')
    .map((item) => item.replace(/^[-•]\s*/, '').trim())
    .filter(Boolean);
}

function formatDate(value: string): string {
  const [year, month] = value.split('-');
  return month && year ? `${month}/${year}` : value;
}

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      <div className="cv-section-rule" />
      {children}
    </section>
  );
}

export default function CvPreviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const cvData = (location.state as { cvData?: CvFormData } | null)?.cvData;

  if (!cvData) {
    return <Navigate to="/cv-builder" replace />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <style>{`
        .cv-sheet {
          --cv-ink: #171717;
          --cv-muted: #777777;
          --cv-rule: #a3a3a3;
          color: var(--cv-ink);
          font-family: Arial, Helvetica, sans-serif;
        }
        .cv-section { margin-top: 2.4rem; }
        .cv-section h2 {
          margin: 0;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.3em;
          text-transform: uppercase;
        }
        .cv-section-rule {
          margin: 0.55rem 0 1.05rem;
          border-top: 1px dotted var(--cv-rule);
        }
        .cv-entry { margin-top: 1.15rem; font-size: 0.73rem; line-height: 1.55; }
        .cv-entry:first-of-type { margin-top: 0; }
        .cv-entry-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1.5rem;
        }
        .cv-entry-title { font-weight: 700; }
        .cv-entry-date { flex-shrink: 0; color: var(--cv-muted); }
        .cv-entry-subtitle { color: var(--cv-muted); }
        .cv-entry ul {
          display: grid;
          gap: 0.12rem;
          margin: 0.3rem 0 0;
          padding: 0;
          list-style: none;
        }
        .cv-entry li {
          position: relative;
          padding-left: 0.9rem;
        }
        .cv-entry li::before {
          position: absolute;
          left: 0;
          content: "•";
          font-weight: 700;
        }
        .cv-meta {
          display: grid;
          gap: 0.55rem;
          font-size: 0.72rem;
        }
        .cv-meta-item { display: flex; align-items: center; gap: 0.55rem; min-width: 0; }
        .cv-meta-item span { overflow-wrap: anywhere; }
        .cv-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem 3.5rem;
          font-size: 0.72rem;
        }
        .cv-grid-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 5.5rem;
          gap: 0.75rem;
        }
        .cv-grid-value { color: var(--cv-muted); }
        .cv-preview-scroll { overflow-x: auto; }
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden !important; }
          #cv-document, #cv-document * { visibility: visible !important; }
          #cv-document {
            position: absolute;
            inset: 0;
            width: 210mm !important;
            min-height: 297mm !important;
            margin: 0 !important;
            padding: 20mm 18mm !important;
            box-shadow: none !important;
          }
        }
      `}</style>

      <div className="mb-6 flex flex-col gap-4 print:hidden sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Final CV</p>
          <h1 className="mt-1 text-2xl font-bold">Review your completed CV</h1>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate('/cv-builder', { state: { cvData } })}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border bg-background px-4 text-sm font-medium hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
            Edit details
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="cv-preview-scroll rounded-2xl bg-muted p-3 sm:p-6">
        <article
          id="cv-document"
          className="cv-sheet mx-auto min-h-[1123px] min-w-[794px] max-w-[794px] bg-white px-[72px] py-[76px] shadow-xl"
        >
          <header className="grid grid-cols-[minmax(0,1fr)_250px] gap-16">
            <div>
              <h1 className="text-[1.7rem] font-bold leading-tight">{cvData.fullName}</h1>
              <p className="mt-1 text-[0.9rem]">{cvData.professionalTitle}</p>
            </div>
            <div className="cv-meta">
              <div className="cv-meta-item"><Phone className="h-3 w-3 fill-current" /><span>{cvData.phone}</span></div>
              <div className="cv-meta-item"><Mail className="h-3 w-3 fill-current" /><span>{cvData.email}</span></div>
              {cvData.website ? (
                <div className="cv-meta-item"><Globe className="h-3 w-3" /><span>{cvData.website}</span></div>
              ) : null}
              <div className="cv-meta-item"><MapPin className="h-3 w-3 fill-current" /><span>{cvData.location}</span></div>
            </div>
          </header>

          <CvSection title="Experience">
            {cvData.experiences.map((entry) => (
              <div key={entry.id} className="cv-entry">
                <div className="cv-entry-head">
                  <span className="cv-entry-title">{entry.role}</span>
                  <span className="cv-entry-date">
                    {formatDate(entry.startDate)} - {entry.current ? 'Present' : formatDate(entry.endDate)}
                  </span>
                </div>
                <div className="cv-entry-subtitle">{entry.company}</div>
                <ul>
                  {splitHighlights(entry.highlights).map((highlight, index) => (
                    <li key={`${entry.id}-${index}`}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </CvSection>

          <CvSection title="Education">
            {cvData.education.map((entry) => (
              <div key={entry.id} className="cv-entry">
                <div className="cv-entry-head">
                  <span className="cv-entry-title">{entry.qualification}</span>
                  <span className="cv-entry-date">{entry.year}</span>
                </div>
                <div className="cv-entry-subtitle">{entry.institution}</div>
              </div>
            ))}
          </CvSection>

          {cvData.certificates.length ? (
            <CvSection title="Certificates">
              {cvData.certificates.map((entry) => (
                <div key={entry.id} className="cv-entry">
                  <div className="cv-entry-head">
                    <span className="cv-entry-title">{entry.name}</span>
                    <span className="cv-entry-date">{entry.year}</span>
                  </div>
                  <div className="cv-entry-subtitle">{entry.issuer}</div>
                </div>
              ))}
            </CvSection>
          ) : null}

          <CvSection title="Skills">
            <div className="cv-grid">
              {cvData.skills.map((entry) => (
                <div key={entry.id} className="cv-grid-row">
                  <span>{entry.name}</span>
                  <span className="cv-grid-value">{entry.level}</span>
                </div>
              ))}
            </div>
          </CvSection>

          <CvSection title="Languages">
            <div className="cv-grid">
              {cvData.languages.map((entry) => (
                <div key={entry.id} className="cv-grid-row">
                  <span>{entry.name}</span>
                  <span className="cv-grid-value">{entry.level}</span>
                </div>
              ))}
            </div>
          </CvSection>
        </article>
      </div>
    </div>
  );
}
