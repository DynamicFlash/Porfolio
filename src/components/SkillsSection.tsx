import { useState } from 'react';
import { Bot, Cpu, Database, Server } from 'lucide-react';
import type { SkillCategoryId, SkillGroup } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface SkillsSectionProps {
  groups: SkillGroup[];
}

const GROUP_ICONS: Record<SkillGroup['id'], typeof Bot> = {
  genai: Bot,
  ml: Cpu,
  data: Database,
  mlops: Server,
};

const FILTER_OPTIONS: Array<{ id: SkillCategoryId; label: string }> = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'genai', label: 'GenAI & Agents' },
  { id: 'ml', label: 'ML & Vision' },
  { id: 'data', label: 'Data & Streaming' },
  { id: 'mlops', label: 'MLOps & Cloud' },
];

/** Filterable technical skills matrix organized by engineering discipline. */
export function SkillsSection({ groups }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? groups
      : groups.filter((group) => group.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Languages, Frameworks & Infrastructure"
          subtitle="End-to-end engineering toolkit spanning multi-agent LLM orchestration, distributed Spark pipelines, model serving, and cloud/edge deployment."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          {FILTER_OPTIONS.map((option) => {
            const active = selectedCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(option.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-teal-600 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {visibleGroups.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
            No skill groups match the selected category.
          </p>
        ) : (
          <div
            className={`grid gap-5 ${
              visibleGroups.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
            }`}
          >
            {visibleGroups.map((group) => {
              const Icon = GROUP_ICONS[group.id];
              return (
                <article
                  key={group.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {group.label}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
