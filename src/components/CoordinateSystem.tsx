import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";

/**
 * Animated coordinate grid with axes, labels, and gridlines.
 * Maps math coordinates to SVG pixel coordinates.
 */
interface CoordinateSystemProps {
  xRange?: [number, number];
  yRange?: [number, number];
  showGrid?: boolean;
  fadeIn?: boolean;
  fadeInStart?: number;
  fadeInDuration?: number;
  width?: number;
  height?: number;
  originX?: number;
  originY?: number;
}

export const CoordinateSystem: React.FC<CoordinateSystemProps> = ({
  xRange = [-1, 5],
  yRange = [-1, 5],
  showGrid = true,
  fadeIn = true,
  fadeInStart = 0,
  fadeInDuration = 30,
  width = 800,
  height = 700,
  originX,
  originY,
}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn
    ? interpolate(frame, [fadeInStart, fadeInStart + fadeInDuration], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const padding = 60;
  const plotW = width - 2 * padding;
  const plotH = height - 2 * padding;
  const xSpan = xRange[1] - xRange[0];
  const ySpan = yRange[1] - yRange[0];

  const toSvgX = (x: number) => padding + ((x - xRange[0]) / xSpan) * plotW;
  const toSvgY = (y: number) =>
    padding + ((yRange[1] - y) / ySpan) * plotH;

  const axisOriginX = originX !== undefined ? originX : 0;
  const axisOriginY = originY !== undefined ? originY : 0;

  const gridLines: React.ReactNode[] = [];

  if (showGrid) {
    for (
      let x = Math.ceil(xRange[0]);
      x <= Math.floor(xRange[1]);
      x++
    ) {
      gridLines.push(
        <line
          key={`gx-${x}`}
          x1={toSvgX(x)}
          y1={toSvgY(yRange[0])}
          x2={toSvgX(x)}
          y2={toSvgY(yRange[1])}
          stroke={COLORS.grid}
          strokeWidth={1}
          opacity={0.5}
        />
      );
    }
    for (
      let y = Math.ceil(yRange[0]);
      y <= Math.floor(yRange[1]);
      y++
    ) {
      gridLines.push(
        <line
          key={`gy-${y}`}
          x1={toSvgX(xRange[0])}
          y1={toSvgY(y)}
          x2={toSvgX(xRange[1])}
          y2={toSvgY(y)}
          stroke={COLORS.grid}
          strokeWidth={1}
          opacity={0.5}
        />
      );
    }
  }

  // Tick labels
  const labels: React.ReactNode[] = [];
  for (let x = Math.ceil(xRange[0]); x <= Math.floor(xRange[1]); x++) {
    if (x === 0) continue;
    labels.push(
      <text
        key={`lx-${x}`}
        x={toSvgX(x)}
        y={toSvgY(axisOriginY) + 20}
        fill={COLORS.textSecondary}
        fontSize={14}
        textAnchor="middle"
        fontFamily="monospace"
      >
        {x}
      </text>
    );
  }
  for (let y = Math.ceil(yRange[0]); y <= Math.floor(yRange[1]); y++) {
    if (y === 0) continue;
    labels.push(
      <text
        key={`ly-${y}`}
        x={toSvgX(axisOriginX) - 15}
        y={toSvgY(y) + 5}
        fill={COLORS.textSecondary}
        fontSize={14}
        textAnchor="end"
        fontFamily="monospace"
      >
        {y}
      </text>
    );
  }

  return (
    <g opacity={opacity}>
      {gridLines}
      {/* X-axis */}
      <line
        x1={toSvgX(xRange[0])}
        y1={toSvgY(axisOriginY)}
        x2={toSvgX(xRange[1])}
        y2={toSvgY(axisOriginY)}
        stroke={COLORS.axis}
        strokeWidth={2}
      />
      {/* Y-axis */}
      <line
        x1={toSvgX(axisOriginX)}
        y1={toSvgY(yRange[0])}
        x2={toSvgX(axisOriginX)}
        y2={toSvgY(yRange[1])}
        stroke={COLORS.axis}
        strokeWidth={2}
      />
      {/* Axis arrows */}
      <polygon
        points={`${toSvgX(xRange[1])},${toSvgY(axisOriginY)} ${toSvgX(xRange[1]) - 10},${toSvgY(axisOriginY) - 5} ${toSvgX(xRange[1]) - 10},${toSvgY(axisOriginY) + 5}`}
        fill={COLORS.axis}
      />
      <polygon
        points={`${toSvgX(axisOriginX)},${toSvgY(yRange[1])} ${toSvgX(axisOriginX) - 5},${toSvgY(yRange[1]) + 10} ${toSvgX(axisOriginX) + 5},${toSvgY(yRange[1]) + 10}`}
        fill={COLORS.axis}
      />
      {/* Axis labels */}
      <text
        x={toSvgX(xRange[1]) - 5}
        y={toSvgY(axisOriginY) + 35}
        fill={COLORS.text}
        fontSize={18}
        textAnchor="end"
        fontFamily="serif"
        fontStyle="italic"
      >
        x
      </text>
      <text
        x={toSvgX(axisOriginX) - 20}
        y={toSvgY(yRange[1]) + 10}
        fill={COLORS.text}
        fontSize={18}
        textAnchor="end"
        fontFamily="serif"
        fontStyle="italic"
      >
        y
      </text>
      {labels}
    </g>
  );
};

/**
 * Utility: Convert math coords to SVG coords.
 * Exported for use in scene components.
 */
export function createCoordMapper(
  xRange: [number, number],
  yRange: [number, number],
  width: number,
  height: number,
  padding = 60
) {
  const plotW = width - 2 * padding;
  const plotH = height - 2 * padding;
  const xSpan = xRange[1] - xRange[0];
  const ySpan = yRange[1] - yRange[0];

  return {
    toSvgX: (x: number) => padding + ((x - xRange[0]) / xSpan) * plotW,
    toSvgY: (y: number) => padding + ((yRange[1] - y) / ySpan) * plotH,
    plotW,
    plotH,
    padding,
  };
}
