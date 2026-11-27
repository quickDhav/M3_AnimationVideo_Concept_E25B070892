import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";
import { STUDENT_CONFIG } from "../data/config";
import { Background } from "../components/SharedUI";
import { SubtitleBar, SubtitleEntry } from "../components/SubtitleBar";

/**
 * SCENE 6 — SUMMARY AND CREDITS (4:30–5:00, 900 frames at 30fps)
 *
 * Summary of key concepts, references, and AI tools disclosure.
 */

const subtitles: SubtitleEntry[] = [
  { startFrame: 10, endFrame: 180, text: "Let's recap the three key ideas from this video." },
  { startFrame: 200, endFrame: 380, text: "First: a secant line connects two points on a curve, giving the average rate of change." },
  { startFrame: 400, endFrame: 560, text: "Second: the tangent line is the limiting position of the secant as the two points merge." },
  { startFrame: 580, endFrame: 720, text: "Third: the derivative gives the instantaneous rate of change — the slope at a single point." },
  { startFrame: 740, endFrame: 890, text: "Thank you for watching. This has been From Secant to Tangent: Understanding Derivatives Visually." },
];

interface SummaryPointProps {
  number: number;
  text: string;
  color: string;
  fadeInStart: number;
}

const SummaryPoint: React.FC<SummaryPointProps> = ({
  number,
  text,
  color,
  fadeInStart,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + 25],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const translateX = interpolate(
    frame,
    [fadeInStart, fadeInStart + 25],
    [-40, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        display: "flex",
        alignItems: "flex-start",
        gap: 20,
        marginBottom: 24,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: `${color}25`,
          border: `2px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 700,
          color,
          fontFamily: "'Georgia', serif",
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontSize: 24,
          color: COLORS.text,
          fontFamily: "'Georgia', serif",
          lineHeight: 1.5,
          paddingTop: 6,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const Scene6_Summary: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase: summary (0–600), credits (600+)
  const summaryOpacity = interpolate(
    frame,
    [0, 20, 580, 640],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const creditsOpacity = interpolate(
    frame,
    [600, 660],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill>
      <Background>
        {/* Summary phase */}
        {frame < 650 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "75%",
              opacity: summaryOpacity,
            }}
          >
            <div
              style={{
                fontSize: 44,
                fontFamily: "'Georgia', serif",
                color: COLORS.cyan,
                fontWeight: 700,
                textAlign: "center",
                marginBottom: 50,
              }}
            >
              Key Takeaways
            </div>

            <SummaryPoint
              number={1}
              text="A secant line connects two points on a curve and represents the average rate of change."
              color={COLORS.secant}
              fadeInStart={60}
            />
            <SummaryPoint
              number={2}
              text="The tangent line is the limiting position of the secant line as the two points converge."
              color={COLORS.tangent}
              fadeInStart={200}
            />
            <SummaryPoint
              number={3}
              text="The derivative gives the instantaneous rate of change — the exact slope at a single point."
              color={COLORS.cyan}
              fadeInStart={380}
            />
          </div>
        )}

        {/* Credits phase */}
        {frame >= 600 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              opacity: creditsOpacity,
              width: "80%",
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontFamily: "'Georgia', serif",
                color: COLORS.cyan,
                fontWeight: 700,
                marginBottom: 40,
              }}
            >
              {STUDENT_CONFIG.projectTitle}
            </div>

            <div style={{ fontSize: 22, color: COLORS.text, fontFamily: "'Georgia', serif", marginBottom: 8 }}>
              {STUDENT_CONFIG.studentName}
            </div>
            <div style={{ fontSize: 18, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 4 }}>
              {STUDENT_CONFIG.studentId}
            </div>
            <div style={{ fontSize: 18, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 4 }}>
              {STUDENT_CONFIG.universityName}
            </div>
            <div style={{ fontSize: 18, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 30 }}>
              {STUDENT_CONFIG.courseName} — {STUDENT_CONFIG.submissionDate}
            </div>

            {/* References */}
            <div
              style={{
                borderTop: `1px solid ${COLORS.grid}`,
                paddingTop: 24,
                marginTop: 10,
              }}
            >
              <div style={{ fontSize: 16, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 10 }}>
                References:
              </div>
              <div style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: "'Segoe UI', sans-serif", lineHeight: 1.8 }}>
                James Stewart, <em>Calculus: Early Transcendentals</em>, 8th Edition (2015)
                <br />
                3Blue1Brown, "The Essence of Calculus" (YouTube Series)
              </div>
            </div>

            {/* AI Disclosure */}
            <div
              style={{
                marginTop: 24,
                borderTop: `1px solid ${COLORS.grid}`,
                paddingTop: 18,
              }}
            >
              <div style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: "'Segoe UI', sans-serif", fontStyle: "italic" }}>
                AI Tools Disclosure: This project was developed with assistance from AI tools
                <br />
                for code generation and animation scripting. All mathematical content was verified manually.
              </div>
            </div>
          </div>
        )}

        <SubtitleBar subtitles={subtitles} />
      </Background>
    </AbsoluteFill>
  );
};
