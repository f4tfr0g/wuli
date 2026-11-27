import { useEffect, useState } from 'react';

export function useHashRoute() {
  const read = () => window.location.hash || '#/';
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const update = () => setRoute(read());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  const match = route.match(/^#\/chapter\/([a-z0-9-]+)$/);
  return { route, chapterSlug: match?.[1] ?? null };
}

export function navigate(path: string) {
  if (window.location.hash === `#${path}`) return;
  window.location.hash = path;
}
