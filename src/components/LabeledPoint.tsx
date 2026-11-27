import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";

/**
 * A labeled point on the graph with optional pulse animation.
 */
interface LabeledPointProps {
  cx: number;
  cy: number;
  label: string;
  color?: string;
  labelOffset?: [number, number];
  fadeInStart?: number;
  fadeInDuration?: number;
  radius?: number;
  pulse?: boolean;
}

export const LabeledPoint: React.FC<LabeledPointProps> = ({
  cx,
  cy,
  label,
  color = COLORS.pointA,
  labelOffset = [15, -15],
  fadeInStart = 0,
  fadeInDuration = 15,
  radius = 7,
  pulse = false,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const scale = pulse
    ? 1 + 0.15 * Math.sin((frame - fadeInStart) * 0.15)
    : 1;

  return (
    <g opacity={opacity}>
      {/* Glow */}
      <circle cx={cx} cy={cy} r={radius + 4} fill={color} opacity={0.2} />
      {/* Point */}
      <circle
        cx={cx}
        cy={cy}
        r={radius * scale}
        fill={color}
        stroke="#fff"
        strokeWidth={2}
      />
      {/* Label */}
      <text
        x={cx + labelOffset[0]}
        y={cy + labelOffset[1]}
        fill={COLORS.text}
        fontSize={18}
        fontFamily="monospace"
        fontWeight="bold"
      >
        {label}
      </text>
    </g>
  );
};
