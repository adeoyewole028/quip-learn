/* Hallmark · pre-emit critique: P5 H4 E5 S5 R5 V4 */
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  MapPin,
  Search,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getJobOpportunities } from "@/lib/api/lms";
import type { JobOpportunity } from "@/types/lms";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

function formatPostedDate(value: string): string {
  if (!value) return "Recently posted";

  const parsed = new Date(value.replace(" ", "T"));
  if (Number.isNaN(parsed.getTime())) return "Recently posted";

  return `Posted ${parsed.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
}

function getJobLocation(job: JobOpportunity): string {
  return (
    [job.location, job.country].filter(Boolean).join(", ") ||
    "Location not specified"
  );
}

function isSafeApplicationLink(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

interface JobBoardPageProps {
  eligible: boolean;
  eligibilityLoading: boolean;
}

export default function JobBoardPage({
  eligible,
  eligibilityLoading,
}: JobBoardPageProps) {
  const [jobs, setJobs] = useState<JobOpportunity[]>([]);
  const [query, setQuery] = useState("");
  const [jobType, setJobType] = useState("All types");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (eligibilityLoading || !eligible) {
      return;
    }

    let cancelled = false;

    async function loadJobs() {
      setLoading(true);
      setError(null);

      try {
        const nextJobs = await getJobOpportunities();
        if (!cancelled) {
          setJobs(nextJobs);
        }
      } catch (err) {
        if (!cancelled) {
          setError((err as Error).message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadJobs();

    return () => {
      cancelled = true;
    };
  }, [eligibilityLoading, eligible]);

  const jobTypes = useMemo(
    () => [
      "All types",
      ...Array.from(new Set(jobs.map((job) => job.job_type).filter(Boolean))),
    ],
    [jobs],
  );

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesType = jobType === "All types" || job.job_type === jobType;
      const searchableText = [
        job.title,
        job.company,
        job.location,
        job.country,
        job.description,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesType &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });
  }, [jobType, jobs, query]);

  if (eligibilityLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-4 h-5 w-full max-w-xl" />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!eligible) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <LockKeyhole className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          Complete a course to unlock jobs
        </h1>
        <p className="mt-3 text-muted-foreground">
          The Job Board becomes available after you complete at least one course
          and earn access to its certificate of completion.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Continue learning
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="grid gap-6 border-b pb-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            Career opportunities
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Job Board
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Discover roles from healthcare organisations and employers looking
            for skilled professionals.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-4 shadow-sm">
          <p className="text-sm font-medium">Available opportunities</p>
          <p className="mt-1 text-3xl font-bold text-primary">
            {loading ? "—" : jobs.length}
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-[minmax(0,1fr)_13rem]">
        <label className="relative">
          <span className="sr-only">Search jobs</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by role, company, or location"
            className="pl-9"
          />
        </label>
        <label>
          <span className="sr-only">Filter by job type</span>
          <select
            value={jobType}
            onChange={(event) => setJobType(event.target.value)}
            className="h-9 w-full rounded-md border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {jobTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <div className="mt-12 flex min-h-60 flex-col items-center justify-center gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center text-destructive">
          <AlertCircle className="h-8 w-8" />
          <p className="font-medium">Unable to load job opportunities</p>
          <p className="max-w-md text-sm">{error}</p>
        </div>
      ) : loading ? (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-2xl border bg-card p-6">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="mt-3 h-4 w-1/3" />
              <Skeleton className="mt-6 h-16 w-full" />
              <Skeleton className="mt-6 h-10 w-32" />
            </div>
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="mt-12 flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border bg-muted/30 p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background shadow-sm">
            <BriefcaseBusiness className="h-6 w-6 text-primary" />
          </div>
          <p className="font-semibold">
            {jobs.length
              ? "No matching jobs found"
              : "No opportunities available yet"}
          </p>
          <p className="max-w-md text-sm text-muted-foreground">
            {jobs.length
              ? "Try a different keyword or job type."
              : "Check back soon for newly published opportunities."}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-xl font-bold tracking-tight">
                    {job.title}
                  </h2>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Building2 className="h-4 w-4 shrink-0" />
                    {job.company}
                  </p>
                </div>
                {job.job_type ? (
                  <Badge variant="secondary">{job.job_type}</Badge>
                ) : null}
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {getJobLocation(job)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" />
                  {formatPostedDate(job.created_at)}
                </span>
              </div>

              <p className="mt-5 flex-1 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                {job.description ||
                  "Open this opportunity to view the full role details and application requirements."}
              </p>

              {isSafeApplicationLink(job.application_link) ? (
                <a
                  href={job.application_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-10 w-fit items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View and apply
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-6 text-sm text-destructive">
                  Application link unavailable.
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
