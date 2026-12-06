import { useEffect, useState } from 'react';

const useIntersection = (element: any, rootMargin: string) => {
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    if (!element?.current) return;
    const observer = new IntersectionObserver(
      ([entry], observer) => {
        if (entry.isIntersecting) {
          setVisible(entry.isIntersecting);
          // the ref can already be cleared when the callback runs
          observer.unobserve(entry.target);
        }
      },
      { rootMargin },
    );

    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return isVisible;
};
export default useIntersection;
