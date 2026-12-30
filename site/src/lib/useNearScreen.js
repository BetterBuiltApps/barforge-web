import React from 'react';

// True once the element is within `margin` of the viewport, and stays true.
// For below-the-fold CSS backgrounds, which `loading="lazy"` cannot reach.
// False on the server and on the first client render, so hydration matches.
export function useNearScreen(margin = '600px') {
  const ref = React.useRef(null);
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    if (near || !ref.current) return undefined;
    if (!('IntersectionObserver' in window)) { setNear(true); return undefined; }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) setNear(true); },
      { rootMargin: margin },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near, margin]);
  return [ref, near];
}
