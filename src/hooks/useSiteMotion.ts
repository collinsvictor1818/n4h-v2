import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let headerTween: gsap.core.Tween | null = null;
let headerScrollTrigger: ScrollTrigger | null = null;
let fadeTriggers: ScrollTrigger[] = [];
let tickerCallback: ((time: number) => void) | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initFadeAnimations(): void {
  fadeTriggers.forEach((trigger) => trigger.kill());
  fadeTriggers = [];

  const elements = gsap.utils.toArray<HTMLElement>('.js-fade');
  if (!elements.length) return;

  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return;
  }

  gsap.set(elements, { opacity: 0, y: 60 });

  elements.forEach((el) => {
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', overwrite: true });
      },
      onLeaveBack: () => {
        gsap.set(el, { opacity: 0, y: 60, overwrite: true });
      },
    });
    fadeTriggers.push(trigger);
  });
}

function initHeaderAnimation(): void {
  headerTween?.kill();
  headerScrollTrigger?.kill();

  const header = document.querySelector<HTMLElement>('.site-header-wrap');
  if (!header || prefersReducedMotion()) return;

  headerTween = gsap.from(header, {
    yPercent: -110,
    paused: true,
    duration: 0.5,
    ease: 'power2.out',
  });
  headerTween.progress(1);

  headerScrollTrigger = ScrollTrigger.create({
    start: 'top top',
    end: 99999,
    onUpdate: (self) => {
      if (!headerTween) return;
      if (self.direction === -1) {
        headerTween.play();
      } else if (self.direction === 1) {
        headerTween.reverse();
      }
    },
  });
}

function destroyMotion(): void {
  lenisInstance?.destroy();
  lenisInstance = null;

  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  headerTween?.kill();
  headerTween = null;
  headerScrollTrigger?.kill();
  headerScrollTrigger = null;

  fadeTriggers.forEach((trigger) => trigger.kill());
  fadeTriggers = [];

  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export function useSiteMotion(): void {
  const location = useLocation();

  useEffect(() => {
    if (prefersReducedMotion()) {
      document.documentElement.classList.add('reduce-motion');
      gsap.set('.js-fade', { opacity: 1, y: 0 });
      return;
    }

    document.documentElement.classList.remove('reduce-motion');

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisInstance = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    requestAnimationFrame(() => {
      initFadeAnimations();
      initHeaderAnimation();
      ScrollTrigger.refresh();
    });

    return destroyMotion;
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    lenisInstance?.scrollTo(0, { immediate: true });

    requestAnimationFrame(() => {
      initFadeAnimations();
      ScrollTrigger.refresh();
    });
  }, [location.pathname]);
}
