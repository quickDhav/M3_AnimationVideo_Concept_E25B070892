import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, MATH } from "../data/config";
import { createCoordMapper } from "./CoordinateSystem";

/**
 * Animated parabola f(x) = x² drawn as an SVG path.
 */
interface ParabolaProps {
  xRange?: [number, number];
  yRange?: [number, number];
  width?: number;
  height?: number;
  drawStart?: number;
  drawDuration?: number;
  color?: string;
  strokeWidth?: number;
}

export const Parabola: React.FC<ParabolaProps> = ({
  xRange = [-1, 5],
  yRange = [-1, 5],
  width = 800,
  height = 700,
  drawStart = 0,
  drawDuration = 40,
  color = COLORS.curve,
  strokeWidth = 3,
}) => {
  const frame = useCurrentFrame();
  const { toSvgX, toSvgY } = createCoordMapper(xRange, yRange, width, height);

  // Generate parabola points
  const steps = 200;
  const points: string[] = [];
  const xMin = Math.max(xRange[0], -3);
  // Clamp yRange so curve doesn't go off-screen
  const xMaxByY = Math.sqrt(Math.max(0, yRange[1]));
  const xMax = Math.min(xRange[1], xMaxByY + 0.2);

  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    const y = MATH.f(x);
    if (y > yRange[1] + 0.5 || y < yRange[0] - 0.5) continue;
    const sx = toSvgX(x);
    const sy = toSvgY(y);
    points.push(`${i === 0 ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)}`);
  }

  const pathD = points.join(" ");

  // Animate drawing
  const progress = interpolate(
    frame,
    [drawStart, drawStart + drawDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Approximate total path length
  const totalLength = 1200;

  return (
    <path
      d={pathD}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeDasharray={totalLength}
      strokeDashoffset={totalLength * (1 - progress)}
    />
  );
};
