/* Hallmark · pre-emit critique: P5 H4 E4 S5 R5 V4 */
import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string;
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  year: string;
}

export interface CertificateEntry {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  level: string;
}

export interface LanguageEntry {
  id: string;
  name: string;
  level: string;
}

type RepeatableEntry =
  | ExperienceEntry
  | EducationEntry
  | CertificateEntry
  | SkillEntry
  | LanguageEntry;

export interface CvFormData {
  fullName: string;
  professionalTitle: string;
  phone: string;
  email: string;
  website: string;
  location: string;
  experiences: ExperienceEntry[];
  education: EducationEntry[];
  certificates: CertificateEntry[];
  skills: SkillEntry[];
  languages: LanguageEntry[];
}

let entryCounter = 0;

function createId(): string {
  entryCounter += 1;
  return `cv-entry-${entryCounter}`;
}

function createExperience(): ExperienceEntry {
  return {
    id: createId(),
    role: '',
    company: '',
    startDate: '',
    endDate: '',
    current: false,
    highlights: '',
  };
}

function createEducation(): EducationEntry {
  return { id: createId(), qualification: '', institution: '', year: '' };
}

function createCertificate(): CertificateEntry {
  return { id: createId(), name: '', issuer: '', year: '' };
}

function createSkill(): SkillEntry {
  return { id: createId(), name: '', level: '' };
}

function createLanguage(): LanguageEntry {
  return { id: createId(), name: '', level: '' };
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="rounded-2xl border bg-card p-5 shadow-sm">
      <legend className="px-2 text-lg font-semibold">{title}</legend>
      <p className="mb-5 text-sm text-muted-foreground">{description}</p>
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      <span>
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

function RemoveButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 text-sm text-destructive transition-colors hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={label}
    >
      <Trash2 className="h-4 w-4" />
      Remove
    </button>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-10 items-center gap-2 rounded-md border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Plus className="h-4 w-4" />
      {children}
    </button>
  );
}

export default function CvBuilderPage() {
  const navigate = useNavigate();
  const locationState = (useLocation().state as { cvData?: CvFormData } | null) ?? null;
  const initialData = locationState?.cvData;
  const [fullName, setFullName] = useState(initialData?.fullName ?? '');
  const [professionalTitle, setProfessionalTitle] = useState(initialData?.professionalTitle ?? '');
  const [phone, setPhone] = useState(initialData?.phone ?? '');
  const [email, setEmail] = useState(initialData?.email ?? '');
  const [website, setWebsite] = useState(initialData?.website ?? '');
  const [location, setLocation] = useState(initialData?.location ?? '');
  const [experiences, setExperiences] = useState<ExperienceEntry[]>(
    initialData?.experiences ?? [createExperience()],
  );
  const [education, setEducation] = useState<EducationEntry[]>(
    initialData?.education ?? [createEducation()],
  );
  const [certificates, setCertificates] = useState<CertificateEntry[]>(
    initialData?.certificates.length ? initialData.certificates : [createCertificate()],
  );
  const [skills, setSkills] = useState<SkillEntry[]>(initialData?.skills ?? [createSkill()]);
  const [languages, setLanguages] = useState<LanguageEntry[]>(
    initialData?.languages ?? [createLanguage()],
  );

  function updateEntry<T extends RepeatableEntry>(
    entries: T[],
    setEntries: React.Dispatch<React.SetStateAction<T[]>>,
    id: string,
    updates: Partial<T>,
  ) {
    setEntries(entries.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry)));
  }

  function removeEntry<T extends RepeatableEntry>(
    entries: T[],
    setEntries: React.Dispatch<React.SetStateAction<T[]>>,
    id: string,
  ) {
    if (entries.length === 1) return;
    setEntries(entries.filter((entry) => entry.id !== id));
  }

  function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cvData: CvFormData = {
      fullName,
      professionalTitle,
      phone,
      email,
      website,
      location,
      experiences,
      education,
      certificates: certificates.filter((entry) => entry.name.trim()),
      skills,
      languages,
    };

    navigate('/cv-builder/preview', { state: { cvData } });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Career toolkit</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Build your professional CV</h1>
        <p className="mt-3 text-muted-foreground">
          Complete the required fields, then generate and download your polished CV.
        </p>
      </div>

      <form onSubmit={handleGenerate} className="space-y-6">
          <FormSection title="Personal details" description="The contact information shown at the top of your CV.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required>
                <Input value={fullName} onChange={(event) => setFullName(event.target.value)} required />
              </Field>
              <Field label="Professional title" required>
                <Input
                  value={professionalTitle}
                  onChange={(event) => setProfessionalTitle(event.target.value)}
                  placeholder="Biomedical Engineer"
                  required
                />
              </Field>
              <Field label="Phone number" required>
                <Input value={phone} onChange={(event) => setPhone(event.target.value)} required />
              </Field>
              <Field label="Email address" required>
                <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </Field>
              <Field label="Website or portfolio">
                <Input value={website} onChange={(event) => setWebsite(event.target.value)} />
              </Field>
              <Field label="Location" required>
                <Input value={location} onChange={(event) => setLocation(event.target.value)} required />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Experience" description="Add your most recent role first. Enter one achievement per line.">
            {experiences.map((experience, index) => (
              <div key={experience.id} className="rounded-xl border bg-muted/20 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-medium">Role {index + 1}</h3>
                  <RemoveButton
                    onClick={() => removeEntry(experiences, setExperiences, experience.id)}
                    label={`Remove role ${index + 1}`}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Job title" required>
                    <Input
                      value={experience.role}
                      onChange={(event) =>
                        updateEntry(experiences, setExperiences, experience.id, { role: event.target.value })
                      }
                      required
                    />
                  </Field>
                  <Field label="Company" required>
                    <Input
                      value={experience.company}
                      onChange={(event) =>
                        updateEntry(experiences, setExperiences, experience.id, { company: event.target.value })
                      }
                      required
                    />
                  </Field>
                  <Field label="Start date" required>
                    <Input
                      type="month"
                      value={experience.startDate}
                      onChange={(event) =>
                        updateEntry(experiences, setExperiences, experience.id, { startDate: event.target.value })
                      }
                      required
                    />
                  </Field>
                  <Field label="End date" required={!experience.current}>
                    <Input
                      type="month"
                      value={experience.endDate}
                      disabled={experience.current}
                      onChange={(event) =>
                        updateEntry(experiences, setExperiences, experience.id, { endDate: event.target.value })
                      }
                      required={!experience.current}
                    />
                  </Field>
                </div>
                <label className="mt-4 flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={experience.current}
                    onChange={(event) =>
                      updateEntry(experiences, setExperiences, experience.id, {
                        current: event.target.checked,
                        endDate: event.target.checked ? '' : experience.endDate,
                      })
                    }
                    className="h-4 w-4 accent-primary"
                  />
                  I currently work here
                </label>
                <Field label="Responsibilities and achievements" required>
                  <textarea
                    value={experience.highlights}
                    onChange={(event) =>
                      updateEntry(experiences, setExperiences, experience.id, { highlights: event.target.value })
                    }
                    rows={5}
                    placeholder="Improved equipment uptime by...&#10;Led a team responsible for..."
                    className="mt-4 min-h-28 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring"
                    required
                  />
                </Field>
              </div>
            ))}
            <AddButton onClick={() => setExperiences([...experiences, createExperience()])}>Add role</AddButton>
          </FormSection>

          <FormSection title="Education" description="Include your highest or most relevant qualifications.">
            {education.map((entry, index) => (
              <div key={entry.id} className="rounded-xl border bg-muted/20 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-medium">Education {index + 1}</h3>
                  <RemoveButton
                    onClick={() => removeEntry(education, setEducation, entry.id)}
                    label={`Remove education ${index + 1}`}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Qualification" required>
                    <Input
                      value={entry.qualification}
                      onChange={(event) =>
                        updateEntry(education, setEducation, entry.id, { qualification: event.target.value })
                      }
                      required
                    />
                  </Field>
                  <Field label="Institution" required>
                    <Input
                      value={entry.institution}
                      onChange={(event) =>
                        updateEntry(education, setEducation, entry.id, { institution: event.target.value })
                      }
                      required
                    />
                  </Field>
                  <Field label="Graduation year" required>
                    <Input
                      value={entry.year}
                      inputMode="numeric"
                      placeholder="2024"
                      onChange={(event) =>
                        updateEntry(education, setEducation, entry.id, { year: event.target.value })
                      }
                      required
                    />
                  </Field>
                </div>
              </div>
            ))}
            <AddButton onClick={() => setEducation([...education, createEducation()])}>
              Add education
            </AddButton>
          </FormSection>

          <FormSection title="Certificates" description="Optional professional certifications or licences.">
            {certificates.map((entry, index) => (
              <div key={entry.id} className="rounded-xl border bg-muted/20 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-medium">Certificate {index + 1}</h3>
                  <RemoveButton
                    onClick={() => removeEntry(certificates, setCertificates, entry.id)}
                    label={`Remove certificate ${index + 1}`}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Certificate name">
                    <Input
                      value={entry.name}
                      onChange={(event) =>
                        updateEntry(certificates, setCertificates, entry.id, { name: event.target.value })
                      }
                    />
                  </Field>
                  <Field label="Issuing organisation">
                    <Input
                      value={entry.issuer}
                      onChange={(event) =>
                        updateEntry(certificates, setCertificates, entry.id, { issuer: event.target.value })
                      }
                    />
                  </Field>
                  <Field label="Year or validity">
                    <Input
                      value={entry.year}
                      placeholder="2024 - Present"
                      onChange={(event) =>
                        updateEntry(certificates, setCertificates, entry.id, { year: event.target.value })
                      }
                    />
                  </Field>
                </div>
              </div>
            ))}
            <AddButton onClick={() => setCertificates([...certificates, createCertificate()])}>
              Add certificate
            </AddButton>
          </FormSection>

          <FormSection title="Skills" description="Add practical or professional skills and your proficiency.">
            {skills.map((entry, index) => (
              <div key={entry.id} className="grid gap-3 rounded-xl border bg-muted/20 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <Field label={`Skill ${index + 1}`} required>
                  <Input
                    value={entry.name}
                    onChange={(event) =>
                      updateEntry(skills, setSkills, entry.id, { name: event.target.value })
                    }
                    required
                  />
                </Field>
                <Field label="Proficiency" required>
                  <select
                    value={entry.level}
                    onChange={(event) =>
                      updateEntry(skills, setSkills, entry.id, { level: event.target.value })
                    }
                    className="h-9 rounded-md border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    required
                  >
                    <option value="">Select level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Expert</option>
                  </select>
                </Field>
                <RemoveButton
                  onClick={() => removeEntry(skills, setSkills, entry.id)}
                  label={`Remove skill ${index + 1}`}
                />
              </div>
            ))}
            <AddButton onClick={() => setSkills([...skills, createSkill()])}>Add skill</AddButton>
          </FormSection>

          <FormSection title="Languages" description="List languages you can use professionally.">
            {languages.map((entry, index) => (
              <div key={entry.id} className="grid gap-3 rounded-xl border bg-muted/20 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <Field label={`Language ${index + 1}`} required>
                  <Input
                    value={entry.name}
                    onChange={(event) =>
                      updateEntry(languages, setLanguages, entry.id, { name: event.target.value })
                    }
                    required
                  />
                </Field>
                <Field label="Proficiency" required>
                  <select
                    value={entry.level}
                    onChange={(event) =>
                      updateEntry(languages, setLanguages, entry.id, { level: event.target.value })
                    }
                    className="h-9 rounded-md border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    required
                  >
                    <option value="">Select level</option>
                    <option>Basic</option>
                    <option>Conversational</option>
                    <option>Fluent</option>
                    <option>Native</option>
                  </select>
                </Field>
                <RemoveButton
                  onClick={() => removeEntry(languages, setLanguages, entry.id)}
                  label={`Remove language ${index + 1}`}
                />
              </div>
            ))}
            <AddButton onClick={() => setLanguages([...languages, createLanguage()])}>
              Add language
            </AddButton>
          </FormSection>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            <Check className="h-4 w-4" />
            Generate CV
          </button>
      </form>
    </div>
  );
}
