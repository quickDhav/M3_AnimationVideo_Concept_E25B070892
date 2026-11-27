import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";

/**
 * Subtitle bar at the bottom of the screen, synchronized by frame.
 */
export interface SubtitleEntry {
  startFrame: number;
  endFrame: number;
  text: string;
}

interface SubtitleBarProps {
  subtitles: SubtitleEntry[];
  offsetFrames?: number;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  subtitles,
  offsetFrames = 0,
}) => {
  const frame = useCurrentFrame() + offsetFrames;

  const current = subtitles.find(
    (s) => frame >= s.startFrame && frame <= s.endFrame
  );

  if (!current) return null;

  const fadeIn = interpolate(
    frame,
    [current.startFrame, current.startFrame + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fadeOut = interpolate(
    frame,
    [current.endFrame - 8, current.endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: "translateX(-50%)",
        opacity: Math.min(fadeIn, fadeOut),
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        padding: "12px 32px",
        borderRadius: 8,
        maxWidth: 1400,
        textAlign: "center",
      }}
    >
      <span
        style={{
          color: COLORS.text,
          fontSize: 28,
          fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
          lineHeight: 1.4,
        }}
      >
        {current.text}
      </span>
    </div>
  );
};
