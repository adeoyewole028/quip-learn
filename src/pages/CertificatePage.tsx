import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Award, CheckCircle2, Download, LoaderCircle, XCircle } from 'lucide-react';
import { getCertificatesOfCompletion } from '@/lib/api/lms';
import type { CertificateOfCompletion } from '@/types/lms';

function formatCompletionDate(value: string): string {
  const parsed = new Date(value.replace(' ', 'T'));
  if (Number.isNaN(parsed.getTime())) return value;

  return parsed.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function CertificatePage() {
  const { certificateId } = useParams<{ certificateId: string }>();
  const [searchParams] = useSearchParams();
  const userId = searchParams.get('user_id');
  const [certificate, setCertificate] = useState<CertificateOfCompletion | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function verifyCertificate() {
      if (!certificateId || !userId) {
        setError('This verification link is incomplete.');
        setLoading(false);
        return;
      }

      try {
        const certificates = await getCertificatesOfCompletion(userId);
        const match = certificates.find((item) => item.id === certificateId) ?? null;
        if (cancelled) return;

        if (!match) {
          setError('No issued certificate matches this verification link.');
          return;
        }

        setCertificate(match);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void verifyCertificate();
    return () => {
      cancelled = true;
    };
  }, [certificateId, userId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/40 p-6">
        <div className="flex items-center gap-2 text-muted-foreground">
          <LoaderCircle className="h-5 w-5 animate-spin" />
          Verifying certificate...
        </div>
      </main>
    );
  }

  if (error || !certificate) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/40 p-6">
        <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center shadow-sm">
          <XCircle className="mx-auto h-10 w-10 text-destructive" />
          <h1 className="mt-4 text-xl font-bold">Certificate not verified</h1>
          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          <Link className="mt-6 inline-block text-sm font-medium text-primary hover:underline" to="/">
            Go to Quip Learn
          </Link>
        </div>
      </main>
    );
  }

  const recipientName =
    `${certificate.first_name} ${certificate.last_name}`.trim() || 'Course participant';

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 print:bg-white print:p-0">
      <div className="mx-auto mb-4 flex max-w-5xl justify-end print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Download className="h-4 w-4" />
          Download or print
        </button>
      </div>

      <article className="mx-auto flex min-h-[680px] max-w-5xl flex-col justify-between border-[12px] border-primary bg-white p-8 text-center text-slate-950 shadow-xl print:min-h-screen print:max-w-none print:shadow-none sm:p-14">
        <div>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Award className="h-9 w-9" />
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            LifeBank Quip Learn
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-6xl">
            Certificate of Completion
          </h1>
          <p className="mt-10 text-lg text-slate-600">This certificate is proudly presented to</p>
          <p className="mt-3 border-b border-slate-300 pb-3 font-serif text-3xl font-bold sm:text-5xl">
            {recipientName}
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            for successfully completing
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-2xl font-bold sm:text-3xl">
            {certificate.course_title}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">Completion date</p>
            <p className="mt-1 font-semibold">{formatCompletionDate(certificate.completed_at)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">Certificate ID</p>
            <p className="mt-1 font-mono font-semibold">{certificate.id}</p>
          </div>
          <div>
            <p className="flex items-center justify-center gap-1 text-xs uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Verified
            </p>
            <p className="mt-1 font-semibold">Issued by Quip Learn</p>
          </div>
        </div>
      </article>
    </main>
  );
}
