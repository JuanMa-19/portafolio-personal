import { useEffect, useState } from 'react';
import type { SectionId } from '../data/portfolioData';

export function useActiveSection(sectionIds: SectionId[]): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? 'sobre-mi');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const intersectingIds = new Set<SectionId>();

    const pickByViewportFocus = () => {
      const scrollY = window.scrollY;
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 80) {
        setActiveId(sectionIds[0]);
        return;
      }

      if (scrollY + winHeight >= docHeight - 40) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      if (intersectingIds.size > 0) {
        // Pick the intersecting section closest to the 40% focal band
        const focalY = winHeight * 0.4;
        let bestId: SectionId | null = null;
        let bestDistance = Number.POSITIVE_INFINITY;

        for (const id of sectionIds) {
          if (!intersectingIds.has(id)) continue;
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const clampedDistance =
            focalY >= rect.top && focalY <= rect.bottom
              ? 0
              : Math.min(Math.abs(rect.top - focalY), Math.abs(rect.bottom - focalY));

          if (clampedDistance < bestDistance) {
            bestDistance = clampedDistance;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
          return;
        }
      }

      // Fallback if between sections outside the 35%-45% band
      const focalLine = winHeight * 0.4;
      let fallbackId: SectionId = sectionIds[0];

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= focalLine) {
          fallbackId = el.id as SectionId;
        }
      }

      setActiveId(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            intersectingIds.add(id);
          } else {
            intersectingIds.delete(id);
          }
        }
        pickByViewportFocus();
      },
      {
        threshold: 0,
        rootMargin: '-35% 0px -55% 0px',
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    pickByViewportFocus();
    window.addEventListener('scroll', pickByViewportFocus, { passive: true });
    window.addEventListener('resize', pickByViewportFocus, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', pickByViewportFocus);
      window.removeEventListener('resize', pickByViewportFocus);
    };
  }, [sectionIds]);

  return activeId;
}
