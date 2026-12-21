import { useEffect, useState } from 'react';

const ACTIVE_LINE_OFFSET_PX = 130;

/** Tracks the active section based on scroll position relative to the sticky navbar. */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');
  const sectionKey = sectionIds.join('\0');

  useEffect(() => {
    const ids = sectionKey ? sectionKey.split('\0') : [];
    if (ids.length === 0) return;

    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;

      // Ensure the bottom footer section highlights when scrolled to the bottom of the page.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= ACTIVE_LINE_OFFSET_PX) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [sectionKey]);

  return activeId;
}
