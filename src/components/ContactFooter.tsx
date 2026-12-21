import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useCopyText } from '../hooks/useCopyText';
import type { ProfileInfo } from '../types/portfolio';

interface ContactFooterProps {
  profile: ProfileInfo;
}

/** Contact call-to-action and footer replacing the fixed bottom bar. */
export function ContactFooter({ profile }: ContactFooterProps) {
  const { copied, copyText } = useCopyText();

  return (
    <footer id="contact" className="bg-slate-900 text-slate-200 dark:bg-black">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
              Get in Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Let&apos;s build reliable AI systems together.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              {profile.location} — reach out directly by email or phone, or connect on LinkedIn and
              GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>

            <button
              type="button"
              onClick={() => copyText(profile.email, `mailto:${profile.email}`)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-teal-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Email
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? `Copied ${profile.email} to clipboard` : ''}
            </span>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
            >
              <Phone className="h-4 w-4" />
              {profile.phone}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. Built with React, TypeScript &amp;
            Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-400"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-400"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
