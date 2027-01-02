"use client";
import { useEffect, useRef } from "react";
import { createSeededRandom } from "@/lib/canvasScenes";

interface KineticWordmarkProps {
  text: string;
}

/** Typographic canvas wordmark built from vertical segments that expand smoothly on mount. */
export default function KineticWordmark({ text }: KineticWordmarkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let animationFrameId = 0;
    let isCancelled = false;

    document.fonts.load("700 100px Syncopate").then(() => {
      if (isCancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const canvasWidth = 2400;
      const canvasHeight = 440;
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      const offscreenCanvas = document.createElement("canvas");
      offscreenCanvas.width = canvasWidth;
      offscreenCanvas.height = canvasHeight;
      const offscreenContext = offscreenCanvas.getContext("2d", { willReadFrequently: true });
      if (!offscreenContext) return;

      offscreenContext.font = "700 280px Syncopate";
      offscreenContext.fillStyle = "#fff";
      offscreenContext.textAlign = "center";
      offscreenContext.translate(canvasWidth / 2, 320);
      offscreenContext.scale((canvasWidth * 0.98) / offscreenContext.measureText(text).width, 1.12);
      offscreenContext.fillText(text, 0, 0);

      const pixelData = offscreenContext.getImageData(0, 0, canvasWidth, canvasHeight).data;
      const columnCount = window.innerWidth < 992 ? 130 : 240;
      const columnWidth = canvasWidth / columnCount;
      const randomGenerator = createSeededRandom(7);
      const barSegments: [number, number, number, number][] = [];

      for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
        const sampleX = Math.floor((columnIndex + 0.5) * columnWidth);
        const segmentWidth = columnWidth * (0.62 + randomGenerator() * 0.22);
        let segmentStart = -1;
        let firstLitY = -1;
        let lastLitY = -1;

        for (let sampleY = 0; sampleY <= canvasHeight; sampleY++) {
          const isOpaquePixel = sampleY < canvasHeight && pixelData[(sampleY * canvasWidth + sampleX) * 4 + 3] > 120;
          if (isOpaquePixel && segmentStart < 0) segmentStart = sampleY;
          if (!isOpaquePixel && segmentStart >= 0) {
            barSegments.push([sampleX - segmentWidth / 2, segmentStart, segmentWidth, sampleY - segmentStart]);
            if (firstLitY < 0) firstLitY = segmentStart;
            lastLitY = sampleY;
            segmentStart = -1;
          }
        }

        if (firstLitY >= 0) {
          const topStem = randomGenerator() * randomGenerator() * 60;
          const bottomStem = randomGenerator() * randomGenerator() * 90;
          barSegments.push(
            [sampleX - columnWidth * 0.17, firstLitY - topStem, columnWidth * 0.34, topStem],
            [sampleX - columnWidth * 0.17, lastLitY, columnWidth * 0.34, bottomStem],
          );
        }
      }

      const renderContext = canvas.getContext("2d");
      if (!renderContext) return;

      const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let startTimestamp = 0;

      const renderFrame = (timestamp: number) => {
        startTimestamp ||= timestamp;
        const progress = prefersReducedMotion ? 1 : Math.min(1, Math.max(0, (timestamp - startTimestamp - 80) / 900));
        const easedProgress = 1 - Math.pow(1 - progress, 4);

        renderContext.clearRect(0, 0, canvasWidth, canvasHeight);
        renderContext.fillStyle = "#f0e2d4";
        for (const [segX, segY, segWidth, segHeight] of barSegments) {
          renderContext.fillRect(segX + (segWidth * (1 - easedProgress)) / 2, segY, segWidth * easedProgress, segHeight);
        }
        if (progress < 1) animationFrameId = requestAnimationFrame(renderFrame);
      };

      animationFrameId = requestAnimationFrame(renderFrame);
    });

    return () => {
      isCancelled = true;
      cancelAnimationFrame(animationFrameId);
    };
  }, [text]);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
