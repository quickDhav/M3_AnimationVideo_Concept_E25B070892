import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";

/**
 * Animated text that fades in, optionally with a typewriter effect.
 */
interface AnimatedTextProps {
  text: string;
  x: number;
  y: number;
  fontSize?: number;
  color?: string;
  fadeInStart: number;
  fadeInDuration?: number;
  fontFamily?: string;
  fontWeight?: string | number;
  textAnchor?: "start" | "middle" | "end";
  maxWidth?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  x,
  y,
  fontSize = 24,
  color = COLORS.text,
  fadeInStart,
  fadeInDuration = 20,
  fontFamily = "'Georgia', serif",
  fontWeight = "normal",
  textAnchor = "start",
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [15, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontSize={fontSize}
      fontFamily={fontFamily}
      fontWeight={fontWeight}
      textAnchor={textAnchor}
      opacity={opacity}
      transform={`translate(0, ${translateY})`}
    >
      {text}
    </text>
  );
};

/**
 * Animated HTML div text — for use outside SVG contexts.
 */
interface AnimatedDivTextProps {
  children: React.ReactNode;
  fadeInStart: number;
  fadeInDuration?: number;
  style?: React.CSSProperties;
}

export const AnimatedDivText: React.FC<AnimatedDivTextProps> = ({
  children,
  fadeInStart,
  fadeInDuration = 20,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const translateY = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [20, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
