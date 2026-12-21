import { CheckCircle2, Layers, Users } from 'lucide-react';
import type { LeadershipInfo, SummaryTrack } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface SummarySectionProps {
  leadership: LeadershipInfo;
  tracks: SummaryTrack[];
}

/** Leadership experience and executive career highlights by engineering track. */
export function SummarySection({ leadership, tracks }: SummarySectionProps) {
  return (
    <section
      id="summary"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership & Impact"
          title="Leadership & Career Highlights"
          subtitle="Technical leadership combined with hands-on delivery across GenAI, MLOps, and distributed ML systems."
        />

        <article className="mb-6 rounded-2xl border border-teal-500/30 bg-white p-6 shadow-xs dark:border-teal-500/25 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {leadership.role}
                  </h3>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Leadership Experience
                  </span>
                </div>
                <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
                  {leadership.company} • {leadership.location}
                </p>
              </div>
            </div>

            <span className="font-mono text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
              {leadership.period}
            </span>
          </div>

          <ul className="mt-5 grid gap-4 text-sm leading-relaxed text-slate-600 md:grid-cols-2 dark:text-slate-300">
            {leadership.highlights.map((item, index) => (
              <li key={`leadership-${index}`} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {tracks.map((track) => (
            <article
              key={track.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{track.role}</h3>
                </div>
                <span className="rounded-full bg-teal-500/12 px-3 py-1 font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
                  {track.projectCount}
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {track.highlights.map((item, index) => (
                  <li key={`${track.id}-highlight-${index}`} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
