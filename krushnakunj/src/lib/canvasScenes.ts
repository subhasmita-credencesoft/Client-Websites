/* Original Konkan coastal canvas scenes used across hero, story, and header backdrops. */
export type CanvasSceneRenderer = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsedSeconds: number,
) => void;

export function createSeededRandom(seed: number): () => number {
  let currentSeed = seed;
  return () => (currentSeed = (currentSeed * 16807) % 2147483647) / 2147483647;
}

/** Layered, naturally scaled flock crossing the coastal photograph in the home hero. */
export const renderHeroBirdsScene: CanvasSceneRenderer = (context, width, height, elapsedSeconds) => {
  const scaleUnit = Math.min(width, height);
  for (let birdIndex = 0; birdIndex < 7; birdIndex++) {
    const birdSize = scaleUnit * (0.018 + (birdIndex % 3) * 0.0035);
    const flightProgress = (elapsedSeconds * (0.06 + (birdIndex % 2) * 0.008) + birdIndex * 0.19) % 1.32;
    const posX = flightProgress * (width + scaleUnit * 0.3) - scaleUnit * 0.15;
    const posY =
      height * (0.19 + (birdIndex % 4) * 0.045) +
      Math.sin(elapsedSeconds * 0.8 + birdIndex * 1.4) * scaleUnit * 0.012;
    const wingFlap = Math.sin(elapsedSeconds * 7 + birdIndex * 1.6) * birdSize * 1.15;

    context.save();
    context.translate(posX, posY);
    context.globalAlpha = 0.78 + (birdIndex % 3) * 0.06;
    context.fillStyle = "#20221d";

    context.beginPath();
    context.ellipse(0, 0, birdSize * 0.29, birdSize * 0.105, -0.08, 0, Math.PI * 2);
    context.fill();

    context.beginPath();
    context.moveTo(birdSize * 0.2, -birdSize * 0.035);
    context.quadraticCurveTo(birdSize * 0.34, -birdSize * 0.22, birdSize * 0.48, -birdSize * 0.08);
    context.lineTo(birdSize * 0.34, birdSize * 0.02);
    context.fill();

    context.beginPath();
    context.moveTo(-birdSize * 0.12, -birdSize * 0.015);
    context.bezierCurveTo(
      -birdSize * 0.26,
      -birdSize * 0.13 - wingFlap,
      -birdSize * 0.69,
      -birdSize * 0.38 - wingFlap,
      -birdSize * 0.98,
      -birdSize * 0.2 - wingFlap * 0.72,
    );
    context.quadraticCurveTo(-birdSize * 0.72, birdSize * 0.015, -birdSize * 0.24, birdSize * 0.095);
    context.quadraticCurveTo(-birdSize * 0.57, birdSize * 0.02, -birdSize * 0.12, -birdSize * 0.015);
    context.closePath();
    context.fill();
    context.restore();
  }
};

/** Shaded shoreline water with layered swell lines for the story section transition band. */
export const renderTideSurfaceScene: CanvasSceneRenderer = (context, width, height, elapsedSeconds) => {
  const waterGradient = context.createLinearGradient(0, 0, 0, height);
  waterGradient.addColorStop(0, "#edd9cf");
  waterGradient.addColorStop(0.38, "#55736b");
  waterGradient.addColorStop(0.7, "#24433e");
  waterGradient.addColorStop(1, "#4a3020");
  context.fillStyle = waterGradient;
  context.fillRect(0, 0, width, height);

  const depthGlow = context.createRadialGradient(width * 0.5, height * 0.55, 0, width * 0.5, height * 0.55, width * 0.62);
  depthGlow.addColorStop(0, "rgba(91, 139, 128, 0.2)");
  depthGlow.addColorStop(0.55, "rgba(49, 91, 84, 0.1)");
  depthGlow.addColorStop(1, "rgba(20, 37, 34, 0)");
  context.fillStyle = depthGlow;
  context.fillRect(0, 0, width, height);

  for (let rowIndex = 0; rowIndex < 5; rowIndex++) {
    const baselineY = height * (0.34 + rowIndex * 0.12);
    const waveAlpha = 0.055 + (1 - rowIndex / 7) * 0.1;
    context.beginPath();
    for (let sampleX = 0; sampleX <= width + 20; sampleX += 20) {
      const sampleY =
        baselineY +
        Math.sin(sampleX / (width * (0.04 + rowIndex * 0.003)) + elapsedSeconds * (0.48 + rowIndex * 0.035) + rowIndex) *
          height *
          (0.018 + rowIndex * 0.001);
      if (sampleX === 0) context.moveTo(sampleX, sampleY);
      else context.lineTo(sampleX, sampleY);
    }
    context.strokeStyle = `rgba(196, 226, 212, ${waveAlpha})`;
    context.lineWidth = Math.max(1, height * 0.004);
    context.stroke();
  }

  for (let glintIndex = 0; glintIndex < 14; glintIndex++) {
    const normalizedSeed = (glintIndex * 0.61803398875) % 1;
    const glintX = normalizedSeed * width;
    const waveRow = (glintIndex * 3) % 5;
    const glintY =
      height * (0.37 + waveRow * 0.12) +
      Math.sin(glintX / (width * 0.05) + elapsedSeconds * 0.55 + glintIndex) * height * 0.018;
    const glintLength = width * (0.006 + (glintIndex % 3) * 0.003);

    context.strokeStyle = `rgba(222, 235, 213, ${0.08 + (glintIndex % 3) * 0.035})`;
    context.lineWidth = Math.max(1, height * 0.004);
    context.beginPath();
    context.moveTo(glintX, glintY);
    context.quadraticCurveTo(glintX + glintLength * 0.5, glintY - height * 0.008, glintX + glintLength, glintY);
    context.stroke();
  }
};

/** Coastal coconut palms and soaring birds framing the highlights showcase. */
export const renderPalmHighlightsScene: CanvasSceneRenderer = (context, width, height, elapsedSeconds) => {
  const scaleUnit = Math.min(width, height);
  const isCompactViewport = width < 992;

  const drawCoconutPalm = (rootX: number, baseY: number, trunkHeight: number, trunkLean: number, swayPhase: number) => {
    const windSway = Math.sin(elapsedSeconds * 0.65 + swayPhase) * trunkHeight * 0.012;
    const crownX = rootX + trunkLean + windSway;
    const crownY = baseY - trunkHeight;

    const trunkGradient = context.createLinearGradient(rootX - trunkHeight * 0.025, 0, rootX + trunkHeight * 0.025, 0);
    trunkGradient.addColorStop(0, "#3a2419");
    trunkGradient.addColorStop(0.32, "#806044");
    trunkGradient.addColorStop(0.58, "#b18a60");
    trunkGradient.addColorStop(0.82, "#62442e");
    trunkGradient.addColorStop(1, "#352116");
    context.fillStyle = trunkGradient;

    context.beginPath();
    context.moveTo(rootX - trunkHeight * 0.03, baseY);
    context.bezierCurveTo(
      rootX - trunkHeight * 0.012,
      baseY - trunkHeight * 0.34,
      crownX - trunkHeight * 0.028,
      crownY + trunkHeight * 0.24,
      crownX - trunkHeight * 0.012,
      crownY,
    );
    context.lineTo(crownX + trunkHeight * 0.014, crownY);
    context.bezierCurveTo(
      crownX + trunkHeight * 0.006,
      crownY + trunkHeight * 0.28,
      rootX + trunkHeight * 0.035,
      baseY - trunkHeight * 0.3,
      rootX + trunkHeight * 0.04,
      baseY,
    );
    context.closePath();
    context.fill();

    context.strokeStyle = "rgba(40, 25, 15, 0.42)";
    context.lineWidth = Math.max(1, trunkHeight * 0.004);
    for (let ringIndex = 1; ringIndex < 9; ringIndex++) {
      const ringY = baseY - (trunkHeight * ringIndex) / 10;
      const ringX = rootX + ((crownX - rootX) * ringIndex) / 10;
      context.beginPath();
      context.moveTo(ringX - trunkHeight * 0.025, ringY);
      context.quadraticCurveTo(ringX, ringY + trunkHeight * 0.012, ringX + trunkHeight * 0.028, ringY - trunkHeight * 0.004);
      context.stroke();
    }

    const baseFrondAngles = [-3.05, -2.5, -1.95, -1.35, -0.72, -0.12, 0.48];
    baseFrondAngles.forEach((baseAngle, frondIndex) => {
      const animatedAngle = baseAngle + Math.sin(elapsedSeconds * 0.7 + swayPhase + frondIndex) * 0.035;
      const frondLength = trunkHeight * (isCompactViewport ? 0.27 : 0.34) * (frondIndex % 3 === 0 ? 0.86 : 1);
      const tipX = crownX + Math.cos(animatedAngle) * frondLength;
      const tipY = crownY + Math.sin(animatedAngle) * frondLength * 0.68 + frondLength * 0.28;
      const midX = crownX + Math.cos(animatedAngle) * frondLength * 0.56;
      const midY = crownY + Math.sin(animatedAngle) * frondLength * 0.58 - frondLength * 0.08;

      const frondGradient = context.createLinearGradient(crownX, crownY, tipX, tipY);
      frondGradient.addColorStop(0, frondIndex % 2 ? "#4c7047" : "#6e854b");
      frondGradient.addColorStop(0.55, frondIndex % 2 ? "#87975c" : "#a4a368");
      frondGradient.addColorStop(1, "#d0b77a");

      context.fillStyle = frondGradient;
      context.strokeStyle = "rgba(45, 54, 31, 0.5)";
      context.lineWidth = Math.max(0.8, trunkHeight * 0.0025);
      context.beginPath();
      context.moveTo(crownX, crownY);
      context.quadraticCurveTo(midX, midY, tipX, tipY);
      context.quadraticCurveTo(midX + Math.cos(animatedAngle + 1.1) * frondLength * 0.08, midY + frondLength * 0.1, crownX, crownY);
      context.closePath();
      context.fill();
      context.stroke();

      context.strokeStyle = "rgba(238, 218, 164, 0.55)";
      context.lineWidth = Math.max(0.7, trunkHeight * 0.0016);
      context.beginPath();
      context.moveTo(crownX, crownY);
      context.quadraticCurveTo(midX, midY, tipX, tipY);
      context.stroke();

      for (let leafletIndex = 1; leafletIndex <= 4; leafletIndex++) {
        const stemRatio = leafletIndex / 5;
        const veinX = crownX + (midX - crownX) * stemRatio;
        const veinY = crownY + (midY - crownY) * stemRatio;
        const bladeSpread = frondLength * 0.065 * (1 - stemRatio * 0.5);

        context.strokeStyle = "rgba(225, 213, 157, 0.52)";
        context.lineWidth = Math.max(0.6, trunkHeight * 0.0012);
        context.beginPath();
        context.moveTo(veinX, veinY);
        context.lineTo(veinX - Math.sin(animatedAngle) * bladeSpread, veinY + Math.cos(animatedAngle) * bladeSpread);
        context.stroke();

        context.beginPath();
        context.moveTo(veinX, veinY);
        context.lineTo(veinX + Math.sin(animatedAngle) * bladeSpread, veinY - Math.cos(animatedAngle) * bladeSpread);
        context.stroke();
      }
    });

    const crownGlow = context.createRadialGradient(
      crownX - trunkHeight * 0.01,
      crownY - trunkHeight * 0.015,
      0,
      crownX,
      crownY,
      trunkHeight * 0.045,
    );
    crownGlow.addColorStop(0, "#c9a66a");
    crownGlow.addColorStop(1, "#49301d");
    context.fillStyle = crownGlow;
    context.beginPath();
    context.ellipse(crownX, crownY, trunkHeight * 0.035, trunkHeight * 0.023, 0, 0, Math.PI * 2);
    context.fill();
  };

  const drawBirdSilhouette = (posX: number, posY: number, birdSize: number, flapPhase: number) => {
    const wingBeat = Math.sin(flapPhase) * birdSize * 0.42;
    context.save();
    context.translate(posX, posY);
    context.fillStyle = "#49372c";
    context.strokeStyle = "rgba(250, 237, 218, 0.45)";
    context.lineWidth = Math.max(0.7, birdSize * 0.06);

    context.beginPath();
    context.ellipse(0, 0, birdSize * 0.24, birdSize * 0.1, -0.12, 0, Math.PI * 2);
    context.fill();

    context.beginPath();
    context.arc(birdSize * 0.2, -birdSize * 0.04, birdSize * 0.075, 0, Math.PI * 2);
    context.fill();

    context.beginPath();
    context.moveTo(birdSize * 0.26, -birdSize * 0.04);
    context.lineTo(birdSize * 0.42, 0);
    context.lineTo(birdSize * 0.26, birdSize * 0.025);
    context.fill();

    context.beginPath();
    context.moveTo(-birdSize * 0.02, -birdSize * 0.015);
    context.quadraticCurveTo(-birdSize * 0.28, -wingBeat, -birdSize * 0.6, -wingBeat * 1.2);
    context.quadraticCurveTo(-birdSize * 0.34, wingBeat * 0.15, -birdSize * 0.12, birdSize * 0.04);
    context.closePath();
    context.fill();
    context.stroke();
    context.restore();
  };

  if (isCompactViewport) {
    drawCoconutPalm(width * 0.04, height * 1.04, height * 0.34, width * 0.05, 1);
    drawCoconutPalm(width * 0.96, height * 1.02, height * 0.4, -width * 0.06, 3);
  } else {
    drawCoconutPalm(width * 0.955, height * 0.98, height * 0.8, -width * 0.015, 1);
    drawCoconutPalm(width * 0.025, height * 1.03, height * 0.45, width * 0.01, 3);
  }

  const horizonBirdY = isCompactViewport ? height * 0.12 : height * 0.18;
  for (let birdIndex = 0; birdIndex < 4; birdIndex++) {
    const flightProgress = (elapsedSeconds * 0.09 + birdIndex * 0.23) % 1.35;
    const birdX = flightProgress * (width + scaleUnit * 0.2) - scaleUnit * 0.1;
    const birdY = horizonBirdY + Math.sin(elapsedSeconds * 0.8 + birdIndex * 1.6) * scaleUnit * 0.025 + (birdIndex % 2) * scaleUnit * 0.035;
    drawBirdSilhouette(birdX, birdY, scaleUnit * (isCompactViewport ? 0.04 : 0.032), elapsedSeconds * 5 + birdIndex * 1.8);
  }
};

/** Renders the shaded coastal palms behind the resort story quote. */
export const renderStoryPalmScene: CanvasSceneRenderer = (context, width, height, elapsedSeconds) => {
  renderPalmHighlightsScene(context, width, height, elapsedSeconds);
};

/** Renders illuminated coastal palms along the right edge of dark page banners. */
export const renderHeaderPalmScene: CanvasSceneRenderer = (context, width, height, elapsedSeconds) => {
  context.save();
  const clipStartRatio = width < 761 ? 0.78 : width < 1100 ? 0.82 : 0.6;
  context.beginPath();
  context.rect(width * clipStartRatio, 0, width * (1 - clipStartRatio), height);
  context.clip();
  context.globalAlpha = width < 761 ? 0.5 : 0.82;
  renderPalmHighlightsScene(context, width, height, elapsedSeconds);
  context.restore();
};
