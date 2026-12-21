import { useMemo, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import type { ExperienceDomain, ExperienceRole } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceSectionProps {
  roles: ExperienceRole[];
  domains: ExperienceDomain[];
}

/** Interactive experience timeline with domain filtering and collapsible project cards. */
export function ExperienceSection({ roles, domains }: ExperienceSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<ExperienceDomain>('All');
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());

  const filteredRoles = useMemo(() => {
    if (selectedDomain === 'All') return roles;
    return roles
      .map((role) => ({
        ...role,
        initiatives: role.initiatives.filter((init) => init.domains.includes(selectedDomain)),
      }))
      .filter((role) => role.initiatives.length > 0);
  }, [roles, selectedDomain]);

  const visibleInitiativeIds = useMemo(
    () => filteredRoles.flatMap((role) => role.initiatives.map((init) => init.id)),
    [filteredRoles],
  );

  const allCollapsed =
    visibleInitiativeIds.length > 0 &&
    visibleInitiativeIds.every((id) => collapsedIds.has(id));

  const toggleInitiative = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAllVisible = () => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (allCollapsed) {
        visibleInitiativeIds.forEach((id) => next.delete(id));
      } else {
        visibleInitiativeIds.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Work History & Key Initiatives"
          subtitle="Filter by technical domain to inspect specific multi-agent GenAI, MLOps, streaming, or computer vision systems."
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter experience initiatives by technical domain"
          >
            {domains.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedDomain(domain)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-teal-600 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start sm:self-auto">
            <span className="whitespace-nowrap font-mono text-xs text-slate-500 dark:text-slate-400">
              {visibleInitiativeIds.length} initiative{visibleInitiativeIds.length === 1 ? '' : 's'}
            </span>
            <button
              type="button"
              onClick={toggleAllVisible}
              disabled={visibleInitiativeIds.length === 0}
              className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {allCollapsed ? 'Expand All' : 'Collapse All'}
            </button>
          </div>
        </div>

        {filteredRoles.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
            No initiatives match the selected domain.
          </p>
        ) : (
          <div className="relative space-y-10 before:absolute before:top-2 before:bottom-2 before:left-4 before:hidden before:w-px before:bg-slate-200 md:before:block dark:before:bg-slate-800">
            {filteredRoles.map((role) => (
              <div key={role.id} className="relative md:pl-12">
                <div
                  aria-hidden="true"
                  className="absolute top-1.5 left-1.5 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-teal-600 bg-white md:flex dark:border-teal-400 dark:bg-slate-950"
                >
                  <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                </div>

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                        {role.role}
                      </h3>
                      {role.isCurrent && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400">
                      <Briefcase className="h-4 w-4" />
                      <span>{role.company}</span>
                      {role.location && (
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          • {role.location}
                        </span>
                      )}
                      {role.companyNote && (
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          ({role.companyNote})
                        </span>
                      )}
                    </p>
                  </div>

                  <span className="font-mono text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                    {role.period}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {role.initiatives.map((initiative) => {
                    const isCollapsed = collapsedIds.has(initiative.id);
                    const detailsId = `initiative-details-${initiative.id}`;
                    return (
                      <article
                        key={initiative.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition-colors hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-900/70"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
                                {initiative.title}
                              </h4>
                              {initiative.domains.map((domain) => (
                                <span
                                  key={domain}
                                  className="rounded-md bg-teal-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-teal-700 dark:text-teal-300"
                                >
                                  {domain}
                                </span>
                              ))}
                            </div>

                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {initiative.tech.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleInitiative(initiative.id)}
                            aria-expanded={!isCollapsed}
                            aria-controls={!isCollapsed ? detailsId : undefined}
                            aria-label={
                              isCollapsed
                                ? `Expand details for ${initiative.title}`
                                : `Collapse details for ${initiative.title}`
                            }
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            {isCollapsed ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronUp className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        {!isCollapsed && (
                          <ul
                            id={detailsId}
                            className="mt-4 space-y-2 border-t border-slate-200/80 pt-3.5 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300"
                          >
                            {initiative.bullets.map((bullet, index) => (
                              <li
                                key={`${initiative.id}-bullet-${index}`}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
