import { useCallback, useEffect, useState } from 'react';

export const DEFAULT_BREAK_POINT = 397;

export const useWindowScroll = (distance = DEFAULT_BREAK_POINT) => {
  const [scrolled, setScrolled] = useState({ isScrolled: false });

  const whenScroll = useCallback(() => {
    setScrolled({
      isScrolled: document.documentElement.scrollTop >= distance,
    });
  }, [setScrolled, distance]);

  // Reset window scrolling when opening page, and start monitoring window scrolling
  useEffect(() => {
    window.scroll({ top: 0 });
    addEventListener('scroll', whenScroll);

    return () => {
      removeEventListener('scroll', whenScroll);
    };
  }, [distance]);

  return scrolled;
};
