import { useCallback, useEffect, useRef, useState } from 'react';

/** Copies text to the clipboard and exposes transient confirmation state. */
export function useCopyText(resetDelayMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    async (value: string, fallbackHref?: string) => {
      try {
        if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
          throw new Error('Clipboard API unavailable');
        }
        await navigator.clipboard.writeText(value);
        if (!isMountedRef.current) return;

        setCopied(true);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
          if (isMountedRef.current) {
            setCopied(false);
          }
        }, resetDelayMs);
      } catch {
        if (fallbackHref) {
          window.location.href = fallbackHref;
        }
      }
    },
    [resetDelayMs],
  );

  return { copied, copyText };
}
