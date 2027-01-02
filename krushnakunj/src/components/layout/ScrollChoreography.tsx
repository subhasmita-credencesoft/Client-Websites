"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { useAppSelector } from "@/store";

/** Coordinates responsive smooth scroll, lightweight GSAP triggers, and respects reduced-motion preferences. */
export default function ScrollChoreography() {
  const pathname = usePathname();
  const previousPathnameRef = useRef(pathname);
  const animationsPaused = useAppSelector((state) => state.ui.animationsPaused);
  const animationsPausedRef = useRef(animationsPaused);

  useEffect(() => {
    animationsPausedRef.current = animationsPaused;
    gsap.globalTimeline.paused(animationsPaused);
    document.documentElement.classList.toggle("is-motion-paused", animationsPaused);
  }, [animationsPaused]);

  useEffect(() => {
    const didRouteChange = previousPathnameRef.current !== pathname;
    previousPathnameRef.current = pathname;
    const shouldResetScroll = didRouteChange && !window.location.hash;
    if (shouldResetScroll) {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    let maxScrollableDistance = 0;
    const measureScrollableDistance = () => {
      maxScrollableDistance = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };
    const updateProgressVariable = (scrollY: number) => {
      const progressRatio = maxScrollableDistance > 0 ? Math.min(1, Math.max(0, scrollY / maxScrollableDistance)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", progressRatio.toFixed(4));
    };

    measureScrollableDistance();
    updateProgressVariable(window.scrollY);

    const documentResizeObserver = new ResizeObserver(() => {
      measureScrollableDistance();
      updateProgressVariable(window.scrollY);
    });
    documentResizeObserver.observe(document.documentElement);

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const onNativeScroll = () => updateProgressVariable(window.scrollY);
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => {
        documentResizeObserver.disconnect();
        window.removeEventListener("scroll", onNativeScroll);
      };
    }

    gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
    gsap.config({ nullTargetWarn: false });
    CustomEase.create("resortEaseOut", "0.25,1,0.5,1");
    CustomEase.create("resortEaseInOut", "0.76,0,0.24,1");
    gsap.globalTimeline.paused(animationsPausedRef.current);

    const lenis = new Lenis({
      lerp: 0.16,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.1,
      anchors: true,
      stopInertiaOnNavigate: true,
      autoRaf: false,
    });
    if (shouldResetScroll) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }

    const tickSmoothScroll = (elapsedSeconds: number) => lenis.raf(elapsedSeconds * 1000);
    gsap.ticker.add(tickSmoothScroll);
    gsap.ticker.lagSmoothing(0);

    lenis.on("scroll", ({ scroll }) => {
      ScrollTrigger.update();
      updateProgressVariable(scroll);
    });

    const cleanupMagneticListeners: Array<() => void> = [];
    if (matchMedia("(hover: hover)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
        const handleMouseMove = (event: MouseEvent) => {
          if (animationsPausedRef.current) return;
          const bounds = element.getBoundingClientRect();
          gsap.to(element, {
            x: (event.clientX - bounds.left - bounds.width / 2) * 0.28,
            y: (event.clientY - bounds.top - bounds.height / 2) * 0.28,
            duration: 0.38,
            ease: "power3.out",
          });
        };
        const handleMouseLeave = () => gsap.to(element, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1,0.4)" });
        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);
        cleanupMagneticListeners.push(() => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        });
      });
    }

    let isDisposed = false;
    const hasHomeHero = Boolean(document.querySelector(".home-hero"));

    const gsapContext = gsap.context(() => {
      if (hasHomeHero) {
        gsap.from(".home-hero__location-badge", {
          yPercent: 18,
          duration: 0.45,
          ease: "resortEaseOut",
        });
        gsap.from(".home-hero__highlights li, .home-hero__scroll-cue", {
          yPercent: 28,
          opacity: 0,
          duration: 0.55,
          delay: 0.06,
          stagger: 0.04,
          ease: "resortEaseOut",
        });
        gsap.from(".home-hero__medallion", {
          scale: 0.72,
          rotate: -14,
          opacity: 0,
          duration: 0.65,
          delay: 0.14,
          ease: "resortEaseOut",
        });

        const heroScrollBase = { trigger: ".home-hero", start: "top top", scrub: 0.2 };
        gsap.to(".home-hero__backdrop", {
          scale: 1.08,
          yPercent: 2,
          ease: "none",
          scrollTrigger: { ...heroScrollBase, end: "75% bottom" },
        });
        gsap.to(".home-hero__location-badge, .home-hero__wordmark, .home-hero__medallion, .home-hero__scroll-cue", {
          yPercent: -48,
          opacity: 0,
          ease: "none",
          scrollTrigger: { ...heroScrollBase, end: "45% bottom" },
        });
        gsap
          .timeline({ scrollTrigger: { trigger: ".home-hero", start: "50% bottom", end: "88% bottom", scrub: 0.45 } })
          .to(".home-hero__viewport", { scale: 0.36, borderRadius: 28, ease: "resortEaseOut", duration: 1 })
          .to(".home-hero__overlay", { opacity: 0, duration: 0.35 }, 0);
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) =>
        gsap.from(element, {
          y: 18,
          opacity: 0,
          duration: 0.42,
          ease: "resortEaseOut",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 98%", once: true },
        }),
      );

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((container) => {
        const items = container.children;
        if (!items.length) return;
        gsap.from(items, {
          y: 16,
          opacity: 0,
          duration: 0.38,
          stagger: 0.035,
          ease: "resortEaseOut",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: container, start: "top 97%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((counterElement) => {
        const targetValue = Number(counterElement.dataset.count);
        if (!Number.isFinite(targetValue)) return;
        const animatedCounter = { value: 0 };
        gsap.to(animatedCounter, {
          value: targetValue,
          duration: 0.7,
          ease: "resortEaseOut",
          scrollTrigger: { trigger: counterElement, start: "top 96%", once: true },
          onUpdate: () => {
            counterElement.textContent = String(Math.round(animatedCounter.value));
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".editorial-split__media img, .booking-callout__backdrop").forEach((imageElement) =>
        gsap.fromTo(
          imageElement,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: imageElement.parentElement ?? imageElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        ),
      );
    });

    const matchMediaContext = gsap.matchMedia();
    if (hasHomeHero) {
      matchMediaContext.add("(min-width: 992px)", () => {
        gsap.from(".resort-highlights__heading", {
          scale: 0.85,
          opacity: 0.4,
          ease: "resortEaseInOut",
          transformOrigin: "40% 60%",
          scrollTrigger: { trigger: ".resort-highlights", start: "top 78%", end: "top -15%", scrub: true },
        });
        const cardsTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".resort-highlights",
            start: "top 90%",
            end: "center 45%",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".resort-highlights__card").forEach((cardElement, cardIndex) =>
          cardsTimeline.from(
            cardElement,
            {
              x: 28 + cardIndex * 14,
              y: 48 + cardIndex * 18,
              scale: 0.94,
              rotation: cardIndex % 2 ? -4 : 4,
              ease: "resortEaseOut",
              duration: 1,
            },
            cardIndex * 0.14,
          ),
        );
        cardsTimeline.to({}, { duration: 0.15 });
      });

      matchMediaContext.add("(max-width: 991px)", () => {
        gsap.utils.toArray<HTMLElement>(".resort-highlights__card").forEach((cardElement) =>
          gsap.from(cardElement, {
            scale: 0.96,
            y: 16,
            opacity: 0,
            duration: 0.42,
            ease: "resortEaseOut",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: cardElement, start: "top 97%", once: true },
          }),
        );
      });
    }

    let splitStoryContext: gsap.Context | undefined;
    if (hasHomeHero) {
      document.fonts.ready.then(() => {
        if (isDisposed) return;
        splitStoryContext = gsap.context(() => {
          const splitQuote = new SplitText(".resort-story__quote", { type: "words,chars", aria: "none" });
          gsap.from(splitQuote.chars, {
            opacity: 0.22,
            stagger: 0.06,
            ease: "resortEaseOut",
            scrollTrigger: { trigger: ".resort-story", start: "top 80%", end: "center 48%", scrub: true },
          });
        });
        ScrollTrigger.refresh();
      });
    }

    ScrollTrigger.refresh();

    return () => {
      isDisposed = true;
      documentResizeObserver.disconnect();
      cleanupMagneticListeners.forEach((cleanup) => cleanup());
      matchMediaContext.revert();
      splitStoryContext?.revert();
      gsapContext.revert();
      gsap.ticker.remove(tickSmoothScroll);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
