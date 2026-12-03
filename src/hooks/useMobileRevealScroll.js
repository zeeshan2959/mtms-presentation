import { useEffect, useRef } from "react";
import { SCROLLER_ID, prefersReducedMotion } from "../lib/gsap";

const MOBILE_QUERY = "(max-width: 1023px)";
const USER_SCROLL_COOLDOWN_MS = 2400;

function animateScrollTo(scroller, targetTop, durationMs = 340) {
  if (!scroller) return () => {};

  if (prefersReducedMotion() || durationMs <= 0) {
    scroller.scrollTop = targetTop;
    return () => {};
  }

  const startTop = scroller.scrollTop;
  const delta = targetTop - startTop;
  if (Math.abs(delta) < 2) {
    scroller.scrollTop = targetTop;
    return () => {};
  }

  let rafId = null;
  let startTime = null;
  let cancelled = false;

  const step = (now) => {
    if (cancelled) return;
    if (startTime == null) startTime = now;
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / durationMs);
    // Cubic ease-out for crisp, natural deceleration
    const eased = 1 - Math.pow(1 - t, 3);
    scroller.scrollTop = startTop + delta * eased;
    if (t < 1) {
      rafId = requestAnimationFrame(step);
    }
  };

  rafId = requestAnimationFrame(step);
  return () => {
    cancelled = true;
    if (rafId != null) cancelAnimationFrame(rafId);
  };
}

/**
 * useMobileRevealScroll
 * ---------------------
 * On mobile/tablet viewports (< 1024px) where slide sections stack vertically
 * and overflow `#app-scroll`, automatically scrolls the container smoothly
 * whenever a new revealed step/item arrives so it stays cleanly in view above
 * the floating PresentationControls dock.
 */
export function useMobileRevealScroll({
  step,
  getTargetElement,
  isAutoSequencing = false,
  bottomClearance = 98,
  topClearance = 14,
  scrollToTopOnReset = true,
}) {
  const prevStepRef = useRef(step);
  const cancelAnimRef = useRef(null);
  const userTouchCooldownUntilRef = useRef(0);
  const touchStartYRef = useRef(null);
  const getTargetRef = useRef(getTargetElement);
  getTargetRef.current = getTargetElement;

  // Pause auto-scroll briefly only if the user actively drags or wheels the scroller
  useEffect(() => {
    const scroller = document.getElementById(SCROLLER_ID);
    if (!scroller) return;

    const pauseAutoScroll = () => {
      userTouchCooldownUntilRef.current = Date.now() + USER_SCROLL_COOLDOWN_MS;
      cancelAnimRef.current?.();
      cancelAnimRef.current = null;
    };

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e) => {
      if (touchStartYRef.current == null) return;
      const y = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (Math.abs(y - touchStartYRef.current) > 10) {
        pauseAutoScroll();
      }
    };

    const onWheel = () => {
      pauseAutoScroll();
    };

    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchmove", onTouchMove, { passive: true });
    scroller.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchmove", onTouchMove);
      scroller.removeEventListener("wheel", onWheel);
    };
  }, []);

  useEffect(() => {
    const prevStep = prevStepRef.current;
    prevStepRef.current = step;

    // Do not auto-scroll on initial mount
    if (prevStep === step) return;

    if (typeof window === "undefined" || !window.matchMedia(MOBILE_QUERY).matches) {
      return;
    }

    const scroller = document.getElementById(SCROLLER_ID);
    if (!scroller) return;

    // If user is manually scrolling during auto-playback, do not fight their finger
    if (isAutoSequencing && Date.now() < userTouchCooldownUntilRef.current) {
      return;
    }

    // If reset to step 0 (e.g. Replay), smoothly scroll back to the top
    if (step <= 0 && scrollToTopOnReset) {
      cancelAnimRef.current?.();
      cancelAnimRef.current = animateScrollTo(scroller, 0, 320);
      return;
    }

    let timerId = null;
    let frameId = requestAnimationFrame(() => {
      // Wait one extra frame so newly un-hidden flex/grid items settle layout geometry
      timerId = requestAnimationFrame(() => {
        if (scroller.scrollHeight <= scroller.clientHeight + 4) return;

        // When jumping multiple steps via "Show All" (prevStep -> lastStep), focus the first newly revealed item
        const targetEl =
          getTargetRef.current?.(step, prevStep) ?? null;
        if (!targetEl) return;

        const scrollerRect = scroller.getBoundingClientRect();
        const elRect = targetEl.getBoundingClientRect();
        if (elRect.height === 0 && elRect.width === 0) return;

        const safeTop = scrollerRect.top + topClearance;
        const safeBottom = scrollerRect.bottom - bottomClearance;
        const availableHeight = Math.max(80, safeBottom - safeTop);

        if (elRect.top >= safeTop && elRect.bottom <= safeBottom) {
          return;
        }

        let targetTop = scroller.scrollTop;
        if (elRect.height >= availableHeight) {
          targetTop = scroller.scrollTop + (elRect.top - safeTop);
        } else if (elRect.bottom > safeBottom) {
          targetTop = scroller.scrollTop + (elRect.bottom - safeBottom) + 18;
        } else if (elRect.top < safeTop) {
          targetTop = scroller.scrollTop + (elRect.top - safeTop) - 12;
        }

        const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        targetTop = Math.max(0, Math.min(maxScroll, targetTop));

        cancelAnimRef.current?.();
        cancelAnimRef.current = animateScrollTo(scroller, targetTop, 320);
      });
    });

    return () => {
      cancelAnimationFrame(frameId);
      if (timerId != null) cancelAnimationFrame(timerId);
    };
  }, [step, isAutoSequencing, bottomClearance, topClearance, scrollToTopOnReset]);

  useEffect(() => {
    return () => {
      cancelAnimRef.current?.();
    };
  }, []);
}
