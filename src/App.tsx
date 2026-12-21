import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar, type NavLinkItem } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { SummarySection } from './components/SummarySection';
import {
  EDUCATION,
  EXPERIENCE_DOMAINS,
  EXPERIENCE_ROLES,
  LEADERSHIP,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_GROUPS,
  SUMMARY_TRACKS,
} from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-teal-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg dark:focus:bg-teal-500 dark:focus:text-slate-950"
      >
        Skip to main content
      </a>
      <Navbar
        links={NAV_LINKS}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero profile={PROFILE} />
        <SkillsSection groups={SKILL_GROUPS} />
        <SummarySection leadership={LEADERSHIP} tracks={SUMMARY_TRACKS} />
        <ExperienceSection roles={EXPERIENCE_ROLES} domains={EXPERIENCE_DOMAINS} />
        <ProjectsSection projects={PROJECTS} categories={PROJECT_CATEGORIES} />
        <EducationSection education={EDUCATION} />
      </main>
      <ContactFooter profile={PROFILE} />
    </div>
  );
}
