import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";
import { Background, SceneTitle, EquationBox } from "../components/SharedUI";
import { AnimatedDivText } from "../components/AnimatedText";
import { SubtitleBar, SubtitleEntry } from "../components/SubtitleBar";

/**
 * SCENE 2 — CONCEPT INTRODUCTION (0:35–1:10, 1050 frames at 30fps)
 *
 * Explains derivatives, secant lines, tangent lines,
 * average vs instantaneous rate of change.
 * Introduces f(x) = x².
 */

const subtitles: SubtitleEntry[] = [
  { startFrame: 10, endFrame: 150, text: "A derivative measures how a function changes at any given point." },
  { startFrame: 170, endFrame: 320, text: "Think of it as the instantaneous rate of change — the slope at a single moment." },
  { startFrame: 350, endFrame: 500, text: "A secant line passes through two points on a curve, giving the average rate of change." },
  { startFrame: 520, endFrame: 680, text: "A tangent line just touches the curve at one point, giving the instantaneous rate of change." },
  { startFrame: 710, endFrame: 870, text: "Let's explore this with one of the simplest curves: f of x equals x squared." },
  { startFrame: 890, endFrame: 1040, text: "We'll see how the secant line transforms into the tangent line through limits." },
];

interface ConceptCardProps {
  title: string;
  description: string;
  color: string;
  fadeInStart: number;
  icon: string;
  left: string;
  top: string;
}

const ConceptCard: React.FC<ConceptCardProps> = ({
  title,
  description,
  color,
  fadeInStart,
  icon,
  left,
  top,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + 25],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scale = interpolate(
    frame,
    [fadeInStart, fadeInStart + 25],
    [0.85, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        transform: `scale(${scale})`,
        opacity,
        background: `linear-gradient(135deg, ${color}18, ${color}08)`,
        border: `1px solid ${color}40`,
        borderRadius: 16,
        padding: "28px 32px",
        width: 380,
      }}
    >
      <div style={{ fontSize: 36, marginBottom: 8 }}>{icon}</div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          color,
          fontFamily: "'Georgia', serif",
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 18,
          color: COLORS.textSecondary,
          fontFamily: "'Segoe UI', sans-serif",
          lineHeight: 1.5,
        }}
      >
        {description}
      </div>
    </div>
  );
};

export const Scene2_Introduction: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase: concept cards (0–600), then function intro (600+)
  const cardsVisible = frame < 700;
  const funcVisible = frame >= 600;

  const cardsOpacity = interpolate(
    frame,
    [0, 20, 600, 680],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const funcOpacity = interpolate(
    frame,
    [650, 710],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill>
      <Background>
        <SceneTitle title="Core Concepts" fadeInStart={5} />

        {/* Concept cards */}
        {cardsVisible && (
          <div style={{ opacity: cardsOpacity }}>
            <ConceptCard
              title="Derivative"
              description="The instantaneous rate of change of a function. It tells us the slope at a single point."
              color={COLORS.cyan}
              fadeInStart={30}
              icon="📐"
              left="80px"
              top="160px"
            />
            <ConceptCard
              title="Secant Line"
              description="A line connecting two points on a curve. It gives the average rate of change between them."
              color={COLORS.secant}
              fadeInStart={180}
              icon="📏"
              left="520px"
              top="160px"
            />
            <ConceptCard
              title="Tangent Line"
              description="A line touching the curve at exactly one point. It represents the instantaneous rate of change."
              color={COLORS.tangent}
              fadeInStart={340}
              icon="✏️"
              left="960px"
              top="160px"
            />

            {/* Average vs Instantaneous */}
            <div
              style={{
                position: "absolute",
                top: 520,
                left: "50%",
                transform: "translateX(-50%)",
                textAlign: "center",
                opacity: interpolate(frame, [420, 460], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 60,
                  justifyContent: "center",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, color: COLORS.secant, fontWeight: 700, fontFamily: "'Georgia', serif" }}>
                    Average Rate of Change
                  </div>
                  <div style={{ fontSize: 18, color: COLORS.textSecondary, marginTop: 6, fontFamily: "monospace" }}>
                    Δy / Δx
                  </div>
                  <div style={{ fontSize: 16, color: COLORS.textSecondary, marginTop: 4 }}>
                    (Secant line slope)
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 48,
                    color: COLORS.cyan,
                    opacity: interpolate(frame, [480, 510], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  →
                </div>

                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, color: COLORS.tangent, fontWeight: 700, fontFamily: "'Georgia', serif" }}>
                    Instantaneous Rate of Change
                  </div>
                  <div style={{ fontSize: 18, color: COLORS.textSecondary, marginTop: 6, fontFamily: "monospace" }}>
                    dy / dx = f′(x)
                  </div>
                  <div style={{ fontSize: 16, color: COLORS.textSecondary, marginTop: 4 }}>
                    (Tangent line slope)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Function introduction */}
        {funcVisible && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              opacity: funcOpacity,
            }}
          >
            <div
              style={{
                fontSize: 30,
                color: COLORS.textSecondary,
                fontFamily: "'Georgia', serif",
                marginBottom: 30,
              }}
            >
              Let's explore with a simple function:
            </div>
            <div
              style={{
                fontSize: 72,
                fontFamily: "'Courier New', monospace",
                color: COLORS.cyan,
                fontWeight: 700,
                textShadow: `0 0 40px ${COLORS.cyan}40`,
              }}
            >
              f(x) = x²
            </div>
            <div
              style={{
                fontSize: 24,
                color: COLORS.textSecondary,
                fontFamily: "'Georgia', serif",
                marginTop: 30,
                opacity: interpolate(frame, [780, 820], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              The simplest polynomial curve — a parabola
            </div>
          </div>
        )}

        <SubtitleBar subtitles={subtitles} />
      </Background>
    </AbsoluteFill>
  );
};
