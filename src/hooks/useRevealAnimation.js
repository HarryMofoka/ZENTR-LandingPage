/**
 * @file useRevealAnimation.js
 * @description Custom React hook for scroll-triggered reveal animations.
 *
 * PURPOSE
 * ───────
 * Replaces the original inline `<script>` that used a vanilla JavaScript
 * IntersectionObserver. By wrapping this logic in a React hook, we gain:
 * 1. Automatic cleanup when the component unmounts (prevents memory leaks)
 * 2. A declarative API — components simply call the hook instead of managing
 *    DOM class mutations manually
 * 3. Compatibility with React's rendering lifecycle (avoids race conditions
 *    between React's virtual DOM and manual DOM manipulation)
 *
 * HOW IT WORKS
 * ────────────
 * 1. The hook accepts a `ref` to a container element.
 * 2. On mount, it queries all headings, paragraphs, buttons, and `.reveal-hidden`
 *    elements inside that container.
 * 3. Each matching element is observed by an IntersectionObserver.
 * 4. When an element scrolls into view (≥10% visible), the `reveal-hidden`
 *    class is removed and `animate-in` is added, triggering the CSS animation.
 * 5. The element is then unobserved to avoid re-triggering the animation.
 *
 * WHY 10% threshold?
 * ──────────────────
 * A small threshold (0.1) means the animation fires as soon as the element
 * peeks into the viewport, giving users immediate visual feedback as they
 * scroll. A higher threshold would delay the animation, making the page
 * feel sluggish.
 *
 * @param {React.RefObject} containerRef - A ref to the DOM container whose
 *   children should be animated on scroll.
 *
 * @example
 * function MySection() {
 *   const sectionRef = useRef(null);
 *   useRevealAnimation(sectionRef);
 *   return <section ref={sectionRef}>...</section>;
 * }
 */

import { useEffect } from 'react';

export default function useRevealAnimation(containerRef) {
    useEffect(() => {
        if (!containerRef.current) return undefined;

        const targets = containerRef.current.querySelectorAll(
            'h1, h2, h3, p, button, .reveal-hidden'
        );

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced || typeof IntersectionObserver === 'undefined') {
            targets.forEach((el) => {
                el.classList.remove('reveal-hidden');
            });
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove('reveal-hidden');
                        entry.target.classList.add('animate-in');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        targets.forEach((el) => {
            if (!el.closest('.animate-marquee-infinite')) {
                el.classList.add('reveal-hidden');
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, [containerRef]);
}
