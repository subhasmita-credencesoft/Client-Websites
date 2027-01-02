"use client";
import { useEffect, useRef } from "react";
import type { CanvasSceneRenderer } from "@/lib/canvasScenes";
import { useAppSelector } from "@/store";

interface SceneCanvasProps {
  scene: CanvasSceneRenderer;
  className?: string;
  reveal?: boolean;
}

/** Draws a responsive animated canvas scene and pauses automatically when offscreen or paused. */
export default function SceneCanvas({ scene, className, reveal = true }: SceneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationsPaused = useAppSelector((state) => state.ui.animationsPaused);
  const pausedRef = useRef(animationsPaused);
  const scheduleFrameRef = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = animationsPaused;
    if (!animationsPaused) scheduleFrameRef.current();
  }, [animationsPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let viewportWidth = 0;
    let viewportHeight = 0;
    let frameId = 0;
    let isIntersecting = false;
    let needsRepaint = true;
    let previousTimestamp = 0;
    let elapsedSeconds = 3;
    let sceneOpacity = reveal && !prefersReducedMotion ? 0 : 1;

    const handleResize = () => {
      viewportWidth = canvas.clientWidth;
      viewportHeight = canvas.clientHeight;
      if (!viewportWidth || !viewportHeight) return;
      canvas.width = Math.round(viewportWidth);
      canvas.height = Math.round(viewportHeight);
      context.setTransform(1, 0, 0, 1, 0, 0);
      needsRepaint = true;
      scheduleFrame();
    };

    const drawScene = () => {
      context.clearRect(0, 0, viewportWidth, viewportHeight);
      context.globalAlpha = sceneOpacity;
      scene(context, viewportWidth, viewportHeight, elapsedSeconds);
      context.globalAlpha = 1;
    };

    const renderLoop = (timestamp: number) => {
      frameId = 0;
      if (!isIntersecting || !viewportWidth || !viewportHeight) return;
      if (timestamp - previousTimestamp < 50) {
        frameId = requestAnimationFrame(renderLoop);
        return;
      }
      const deltaSeconds = Math.min((timestamp - previousTimestamp) / 1000, 0.1);
      previousTimestamp = timestamp;
      const shouldAnimate = !prefersReducedMotion && !pausedRef.current;
      if (shouldAnimate) elapsedSeconds += deltaSeconds;
      if (sceneOpacity < 1) {
        sceneOpacity = Math.min(1, sceneOpacity + deltaSeconds / 1.6);
        needsRepaint = true;
      }
      if (shouldAnimate || needsRepaint) {
        drawScene();
        needsRepaint = false;
      }
      if (shouldAnimate || sceneOpacity < 1) frameId = requestAnimationFrame(renderLoop);
    };

    const scheduleFrame = () => {
      if (isIntersecting && viewportWidth && viewportHeight && !frameId) {
        previousTimestamp = 0;
        frameId = requestAnimationFrame(renderLoop);
      }
    };
    scheduleFrameRef.current = scheduleFrame;

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) scheduleFrame();
        else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      },
      { rootMargin: "20% 0px" },
    );
    intersectionObserver.observe(canvas);
    scheduleFrame();

    return () => {
      scheduleFrameRef.current = () => {};
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [scene, reveal]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
