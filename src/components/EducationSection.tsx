import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface EducationSectionProps {
  education: EducationItem;
}

/** Academic degree and final-year engineering capstone section. */
export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Academic Background" title="Education" />

        <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  {education.institution}
                </h3>
                <p className="mt-1 text-base font-medium text-teal-700 dark:text-teal-400">
                  {education.degree}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {education.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
              <span className="font-mono text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                {education.period}
              </span>
              <span className="rounded-full bg-teal-500/12 px-3 py-1 font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
                Score: {education.score}
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                Capstone Project:{' '}
              </span>
              {education.project}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
