import { useEffect, useState } from 'react';

/** Shared UA sniffing. barforgeweightlifting.com/get (get.js, no React) uses this to
 * redirect outright; AppStoreButton and HealthBadge (Chrome.jsx) use the
 * `useDevice` hook below to swap in Android-specific copy instead of
 * claiming an Apple-only capability, or a Play Store listing that doesn't
 * exist yet. One place to sniff the UA so the two never drift apart. */
export function detectDevice() {
  const ua = navigator.userAgent;
  // iPadOS 13+ reports as "Macintosh" with touch support, not "iPad".
  const isIOS = /iPhone|iPad|iPod/.test(ua)
    || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'other';
}

/** Starts as 'other' (what the prerendered HTML and a non-JS visitor both see)
 * and resolves to the real device in an effect. It must not read the UA during
 * render: the home page is server-rendered at build time and hydrated
 * (scripts/prerender.mjs, main.jsx), and a first client render that differs
 * from the server one makes React throw the static page away. */
export function useDevice() {
  const [device, setDevice] = useState('other');
  useEffect(() => { setDevice(detectDevice()); }, []);
  return device;
}
