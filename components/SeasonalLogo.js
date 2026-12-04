'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Seasonal logo configuration (inclusive through January 2, 2027 local date).
 * Automatically reverts to each page's original brand logo on January 3, 2027.
 */
export const SEASONAL_LOGO_CONFIG = {
  endYear: 2027,
  endMonth: 1, // January (1-12)
  endDay: 2,
  lightBgSrc: '/image/logo/logo-christmas-2026.png',
  darkBgSrc: '/image/logo/logo-christmas-2026-white.png',
};

const LIGHT_LOGO_PATHS = new Set([
  '/logo.png',
  '/image/logo/logo.png',
  '/image/logo/logo-black.png',
  '/image/logo/logo.svg',
  '/image/logo/logo-2.svg',
  '/image/logo/logo-black.svg',
]);

const DARK_LOGO_PATHS = new Set([
  '/image/logo/logo-white.png',
  '/image/logo/logofooter.png',
  '/image/section/logofooter.png',
]);

const AARAA_HOSTS = new Set([
  'aaraainfrastructure.com',
  'www.aaraainfrastructure.com',
]);

export function isSeasonalLogoActive(date = new Date(), config = SEASONAL_LOGO_CONFIG) {
  const ymd =
    date.getFullYear() * 10000 +
    (date.getMonth() + 1) * 100 +
    date.getDate();
  const endYmd =
    config.endYear * 10000 +
    config.endMonth * 100 +
    config.endDay;
  return ymd <= endYmd;
}

function normalizeLogoPathname(rawSrc) {
  if (!rawSrc || typeof rawSrc !== 'string') return null;
  const trimmed = rawSrc.trim();
  if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return null;
  }

  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('//')) {
      const parsed = new URL(trimmed.startsWith('//') ? `https:${trimmed}` : trimmed);
      const isLocal =
        typeof window !== 'undefined' && parsed.hostname === window.location.hostname;
      if (!AARAA_HOSTS.has(parsed.hostname) && !isLocal) {
        return null;
      }
      return parsed.pathname;
    }
  } catch {
    return null;
  }

  const withoutQuery = trimmed.split('?')[0].split('#')[0];
  return withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
}

function getSeasonalReplacement(img, config = SEASONAL_LOGO_CONFIG) {
  // Never alter partner logos inside BrandMarquee or broken-image fallbacks
  if (img.closest('.aaraa-fixed-brand-bar')) return null;
  if (img.getAttribute('data-fallback-applied') === 'true') return null;

  const rawSrc = img.getAttribute('src');
  if (!rawSrc) return null;
  if (rawSrc === config.lightBgSrc || rawSrc === config.darkBgSrc) return null;

  const normalized = normalizeLogoPathname(rawSrc);
  if (!normalized) return null;

  if (LIGHT_LOGO_PATHS.has(normalized)) {
    return config.lightBgSrc;
  }

  if (DARK_LOGO_PATHS.has(normalized)) {
    const onWhiteHeader =
      Boolean(img.closest('.bg-color-white, .rb-header')) &&
      !img.closest('footer, .footer, .logo-footer');
    return onWhiteHeader ? config.lightBgSrc : config.darkBgSrc;
  }

  return null;
}

function applySeasonalLogos() {
  if (typeof document === 'undefined') return;
  const images = document.querySelectorAll('img');
  images.forEach((img) => {
    const replacement = getSeasonalReplacement(img);
    if (!replacement) return;

    if (!img.hasAttribute('data-seasonal-orig-src')) {
      img.setAttribute('data-seasonal-orig-src', img.getAttribute('src') || '');
    }
    if (img.hasAttribute('srcset') && !img.hasAttribute('data-seasonal-orig-srcset')) {
      img.setAttribute('data-seasonal-orig-srcset', img.getAttribute('srcset') || '');
      img.removeAttribute('srcset');
    }
    if (!img.style.objectFit) {
      img.style.objectFit = 'contain';
    }
    img.setAttribute('data-seasonal-logo', 'active');
    img.setAttribute('src', replacement);
  });
}

function restoreOriginalLogos() {
  if (typeof document === 'undefined') return;
  const swapped = document.querySelectorAll('img[data-seasonal-orig-src]');
  swapped.forEach((img) => {
    const origSrc = img.getAttribute('data-seasonal-orig-src');
    if (origSrc) {
      img.setAttribute('src', origSrc);
    }
    const origSrcset = img.getAttribute('data-seasonal-orig-srcset');
    if (origSrcset) {
      img.setAttribute('srcset', origSrcset);
      img.removeAttribute('data-seasonal-orig-srcset');
    }
    img.removeAttribute('data-seasonal-orig-src');
    img.removeAttribute('data-seasonal-logo');
  });
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function SeasonalLogo() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if (!isSeasonalLogoActive(new Date())) {
      restoreOriginalLogos();
      return undefined;
    }

    applySeasonalLogos();

    let rafId = null;
    const observer = new MutationObserver(() => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (isSeasonalLogoActive(new Date())) {
          applySeasonalLogos();
        } else {
          restoreOriginalLogos();
        }
      });
    });

    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src'],
      });
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
