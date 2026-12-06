import { useLayoutEffect, useState } from 'react';

interface MediaQuery {
  query: string;
  matches: boolean;
}

const useMediaQuery = (minBreakpoint = 0, maxBreakpoint = 99999): boolean => {
  const query =
    `(min-width:${minBreakpoint}px)` +
    (maxBreakpoint ? ` and (max-width:${maxBreakpoint}px)` : null);
  const [mediaQuery, setMediaQuery] = useState<MediaQuery>(() => ({
    query,
    matches: typeof window !== 'undefined' && window.matchMedia(query).matches,
  }));

  useLayoutEffect(() => {
    const matchMedia = window.matchMedia(query);

    function handleMediaChange(event: MediaQueryListEvent) {
      setMediaQuery({ query, matches: event.matches });
    }

    matchMedia.addEventListener('change', handleMediaChange);

    setMediaQuery({ query, matches: matchMedia.matches });

    return () => {
      matchMedia.removeEventListener('change', handleMediaChange);
    };
  }, [query]);

  return mediaQuery.matches;
};

export default useMediaQuery;
