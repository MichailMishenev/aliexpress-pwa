import { useEffect, useRef, useState } from 'react';

export function useInfiniteScroll<T>(
  items: T[],
  perPage = 20,
  storageKey = 'scroll'
) {
  const [count, setCount] = useState(() => {
    const saved = sessionStorage.getItem(storageKey);
    return saved ? Number(saved) : perPage;
  });

  const [isLoading, setIsLoading] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    sessionStorage.setItem(storageKey, count.toString());
  }, [count, storageKey]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && count < items.length && !isLoading) {
          setIsLoading(true);
          setTimeout(() => {
            setCount((c) => Math.min(c + perPage, items.length));
            setIsLoading(false);
          }, 300);
        }
      },
      { rootMargin: '100px' }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [count, items.length, perPage, isLoading]);

  return { visible: items.slice(0, count), ref, isLoading };
}
