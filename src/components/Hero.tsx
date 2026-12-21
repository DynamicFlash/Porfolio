import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import { useCopyText } from '../hooks/useCopyText';
import type { ProfileInfo } from '../types/portfolio';

interface HeroProps {
  profile: ProfileInfo;
}

/** Hero section introducing profile, bio, portrait, quick actions, and impact stats. */
export function Hero({ profile }: HeroProps) {
  const { copied, copyText } = useCopyText();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.45fr_0.9fr] lg:gap-14">
          <div>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-300">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              <span>{profile.headline}</span>
              <span className="text-teal-600/60 dark:text-teal-300/60">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {profile.firstName}{' '}
              <span className="text-teal-600 dark:text-teal-400">{profile.lastName}</span>
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-slate-600 sm:text-base dark:text-slate-300">
              {profile.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>

              <button
                type="button"
                onClick={() => copyText(profile.email, `mailto:${profile.email}`)}
                aria-label={
                  copied ? 'Email copied to clipboard' : `Copy email address ${profile.email}`
                }
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {profile.email}
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${profile.email} to clipboard` : ''}
              </span>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Phone className="h-4 w-4" />
                {profile.phone}
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:text-teal-400"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:text-teal-400"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
              <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                <img
                  src={profileImage}
                  alt={`Portrait of ${profile.fullName}`}
                  width={640}
                  height={713}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/4.4] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {profile.cardSubtitle}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  {profile.experienceBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
            >
              <p className="font-display text-2xl font-bold text-teal-600 dark:text-teal-400">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
