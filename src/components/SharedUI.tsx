import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";

/**
 * Shared dark background with subtle radial gradient.
 */
export const Background: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `radial-gradient(ellipse at 50% 40%, ${COLORS.backgroundGradient2} 0%, ${COLORS.backgroundGradient1} 70%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
};

/**
 * Scene title header.
 */
interface SceneTitleProps {
  title: string;
  fadeInStart?: number;
  fadeInDuration?: number;
  fontSize?: number;
  color?: string;
  top?: number;
}

export const SceneTitle: React.FC<SceneTitleProps> = ({
  title,
  fadeInStart = 0,
  fadeInDuration = 25,
  fontSize = 48,
  color = COLORS.cyan,
  top = 50,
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
    [-20, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        fontSize,
        fontFamily: "'Georgia', serif",
        fontWeight: 700,
        color,
        textAlign: "center",
        letterSpacing: 2,
      }}
    >
      {title}
    </div>
  );
};

/**
 * Equation box with optional highlight.
 */
interface EquationBoxProps {
  equation: string;
  fadeInStart: number;
  fadeInDuration?: number;
  top?: number | string;
  left?: number | string;
  fontSize?: number;
  color?: string;
  highlightColor?: string;
  textAlign?: "center" | "left" | "right";
  position?: "absolute" | "relative";
}

export const EquationBox: React.FC<EquationBoxProps> = ({
  equation,
  fadeInStart,
  fadeInDuration = 20,
  top,
  left = "50%",
  fontSize = 36,
  color = COLORS.formula,
  highlightColor,
  textAlign = "center",
  position = "absolute",
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scale = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [0.9, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position,
        top,
        left,
        transform:
          position === "absolute"
            ? `translateX(-50%) scale(${scale})`
            : `scale(${scale})`,
        opacity,
        fontSize,
        fontFamily: "'Courier New', monospace",
        color: highlightColor || color,
        textAlign,
        padding: "10px 24px",
        borderRadius: 8,
        background: highlightColor
          ? `${highlightColor}15`
          : "transparent",
        border: highlightColor
          ? `1px solid ${highlightColor}30`
          : "none",
        whiteSpace: "pre-wrap",
      }}
    >
      {equation}
    </div>
  );
};
