import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";
import { Background, SceneTitle } from "../components/SharedUI";
import { SubtitleBar, SubtitleEntry } from "../components/SubtitleBar";

/**
 * SCENE 4 — WORKED MATHEMATICAL EXAMPLE (2:00–3:20, 2400 frames at 30fps)
 *
 * Shows every algebraic step individually.
 * Highlights the cancellation of h.
 * Shows why h ≠ 0 during simplification.
 * Animates from the difference quotient to 2 + h, then the limit.
 */

const subtitles: SubtitleEntry[] = [
  { startFrame: 10, endFrame: 150, text: "Let's work through the algebra step by step." },
  { startFrame: 170, endFrame: 350, text: "We start with the difference quotient — the slope of the secant line." },
  { startFrame: 380, endFrame: 550, text: "Substituting f(x) = x², we get: f(1+h) minus f(1), all over h." },
  { startFrame: 580, endFrame: 750, text: "f(1+h) is (1+h) squared. f(1) is just 1." },
  { startFrame: 780, endFrame: 950, text: "Expanding (1+h) squared gives us 1 + 2h + h²." },
  { startFrame: 980, endFrame: 1150, text: "Subtracting 1 from the numerator: we get 2h + h²." },
  { startFrame: 1180, endFrame: 1400, text: "Now here's the key step: we can factor out h from the numerator." },
  { startFrame: 1430, endFrame: 1600, text: "Since h is not zero, we can cancel it. This gives us 2 + h." },
  { startFrame: 1630, endFrame: 1850, text: "Important: h must not be zero during this cancellation. We cancel h only because h ≠ 0." },
  { startFrame: 1880, endFrame: 2080, text: "Now, after simplification, we take the limit as h approaches zero." },
  { startFrame: 2110, endFrame: 2250, text: "The limit of 2 + h as h approaches 0 is simply 2." },
  { startFrame: 2280, endFrame: 2390, text: "Therefore, f prime of 1 equals 2. The derivative at x = 1 is 2." },
];

interface StepProps {
  label: string;
  expression: string;
  fadeInStart: number;
  highlight?: boolean;
  highlightColor?: string;
  note?: string;
  noteColor?: string;
  fontSize?: number;
  expressionColor?: string;
}

const AlgebraStep: React.FC<StepProps> = ({
  label,
  expression,
  fadeInStart,
  highlight = false,
  highlightColor = COLORS.highlight,
  note,
  noteColor = COLORS.textSecondary,
  fontSize = 34,
  expressionColor = COLORS.formula,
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
    [-30, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        marginBottom: 18,
        display: "flex",
        alignItems: "baseline",
        gap: 16,
      }}
    >
      <div
        style={{
          fontSize: 16,
          color: COLORS.textSecondary,
          fontFamily: "'Segoe UI', sans-serif",
          minWidth: 60,
          textAlign: "right",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize,
          fontFamily: "'Courier New', monospace",
          color: highlight ? highlightColor : expressionColor,
          padding: highlight ? "6px 16px" : "6px 0",
          borderRadius: 6,
          background: highlight ? `${highlightColor}12` : "transparent",
          border: highlight ? `1px solid ${highlightColor}30` : "none",
        }}
      >
        {expression}
      </div>
      {note && (
        <div
          style={{
            fontSize: 16,
            color: noteColor,
            fontFamily: "'Segoe UI', sans-serif",
            fontStyle: "italic",
            marginLeft: 12,
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
};

export const Scene4_WorkedExample: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1: Difference quotient setup (0–700)
  // Phase 2: Expansion and simplification (700–1500)
  // Phase 3: Cancellation (1500–1900)
  // Phase 4: Limit (1900–2400)

  const phase1Opacity = interpolate(frame, [0, 20, 650, 720], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const phase2Opacity = interpolate(frame, [700, 760, 1450, 1520], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const phase3Opacity = interpolate(frame, [1480, 1540, 1850, 1920], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const phase4Opacity = interpolate(frame, [1880, 1940], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background>
        <SceneTitle title="Step-by-Step Derivation" fadeInStart={5} fontSize={42} />

        {/* Phase 1: Setting up the difference quotient */}
        {frame < 730 && (
          <div
            style={{
              position: "absolute",
              top: 140,
              left: 120,
              opacity: phase1Opacity,
            }}
          >
            <div style={{ fontSize: 26, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 30 }}>
              For f(x) = x² at the point x = 1:
            </div>
            <AlgebraStep
              label=""
              expression="m_secant = [f(1+h) − f(1)] / h"
              fadeInStart={80}
              fontSize={38}
              expressionColor={COLORS.cyan}
            />
            <div style={{ height: 30 }} />
            <AlgebraStep
              label="Step 1"
              expression="= [(1+h)² − 1] / h"
              fadeInStart={250}
            />
            <div style={{ height: 10 }} />
            <div
              style={{
                marginLeft: 76,
                opacity: interpolate(frame, [350, 380], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
              }}
            >
              <div style={{ fontSize: 20, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 10 }}>
                Where:
              </div>
              <div style={{ fontSize: 22, color: COLORS.formula, fontFamily: "monospace", marginBottom: 6 }}>
                f(1+h) = (1+h)² &nbsp;&nbsp;and&nbsp;&nbsp; f(1) = 1² = 1
              </div>
            </div>
          </div>
        )}

        {/* Phase 2: Expansion */}
        {frame >= 700 && frame < 1530 && (
          <div
            style={{
              position: "absolute",
              top: 140,
              left: 120,
              opacity: phase2Opacity,
            }}
          >
            <div style={{ fontSize: 24, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 20 }}>
              Expanding (1+h)²:
            </div>
            <AlgebraStep
              label="Step 2"
              expression="= [1 + 2h + h² − 1] / h"
              fadeInStart={740}
              fontSize={38}
            />
            <div style={{ height: 20 }} />
            <AlgebraStep
              label=""
              expression="  (1+h)² = 1 + 2h + h²"
              fadeInStart={800}
              fontSize={24}
              expressionColor={COLORS.textSecondary}
            />
            <div style={{ height: 40 }} />
            <div style={{ fontSize: 24, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 20,
              opacity: interpolate(frame, [900, 930], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}>
              The 1's cancel:
            </div>
            <AlgebraStep
              label="Step 3"
              expression="= (2h + h²) / h"
              fadeInStart={950}
              fontSize={38}
              highlight={true}
              highlightColor={COLORS.highlight}
            />

            {/* Visual highlight of the cancellation */}
            {frame >= 1050 && (
              <div
                style={{
                  marginTop: 30,
                  marginLeft: 76,
                  opacity: interpolate(frame, [1050, 1090], [0, 1], {
                    extrapolateLeft: "clamp", extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ fontSize: 22, color: COLORS.textSecondary, fontFamily: "'Georgia', serif" }}>
                  ↑ The <span style={{ color: COLORS.highlight, fontWeight: 700 }}>+1</span> and{" "}
                  <span style={{ color: COLORS.highlight, fontWeight: 700 }}>−1</span> cancel out
                </div>
              </div>
            )}
          </div>
        )}

        {/* Phase 3: Factor and cancel h */}
        {frame >= 1480 && frame < 1930 && (
          <div
            style={{
              position: "absolute",
              top: 140,
              left: 120,
              opacity: phase3Opacity,
            }}
          >
            <div style={{ fontSize: 24, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 20 }}>
              Factor h from the numerator:
            </div>
            <AlgebraStep
              label="Step 4"
              expression="= h(2 + h) / h"
              fadeInStart={1510}
              fontSize={40}
            />
            <div style={{ height: 30 }} />

            {/* h ≠ 0 warning */}
            <div
              style={{
                marginLeft: 76,
                opacity: interpolate(frame, [1600, 1640], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
                background: `${COLORS.secant}12`,
                border: `2px solid ${COLORS.secant}50`,
                borderRadius: 10,
                padding: "14px 24px",
                maxWidth: 700,
                marginBottom: 30,
              }}
            >
              <div style={{ fontSize: 22, color: COLORS.secant, fontFamily: "'Georgia', serif", fontWeight: 700 }}>
                ⚠ Important: h ≠ 0
              </div>
              <div style={{ fontSize: 18, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginTop: 6 }}>
                We can cancel h from numerator and denominator <strong>only because h is not zero</strong>.
                Division by zero is undefined.
              </div>
            </div>

            <AlgebraStep
              label="Step 5"
              expression="= 2 + h"
              fadeInStart={1700}
              fontSize={44}
              highlight={true}
              highlightColor={COLORS.tangent}
              note="(for h ≠ 0)"
              noteColor={COLORS.secant}
            />
          </div>
        )}

        {/* Phase 4: Take the limit */}
        {frame >= 1880 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              opacity: phase4Opacity,
            }}
          >
            <div style={{ fontSize: 26, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 30 }}>
              Now take the limit as h approaches 0:
            </div>

            <div
              style={{
                fontSize: 44,
                fontFamily: "'Courier New', monospace",
                color: COLORS.cyan,
                marginBottom: 20,
                opacity: interpolate(frame, [1950, 1990], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
              }}
            >
              f′(1) = lim (2 + h)
            </div>
            <div
              style={{
                fontSize: 20,
                fontFamily: "monospace",
                color: COLORS.textSecondary,
                marginBottom: 40,
                opacity: interpolate(frame, [1950, 1990], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
              }}
            >
              h→0
            </div>

            <div
              style={{
                fontSize: 48,
                fontFamily: "'Courier New', monospace",
                color: COLORS.tangent,
                marginBottom: 15,
                opacity: interpolate(frame, [2100, 2140], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
              }}
            >
              = 2 + 0
            </div>

            {/* Final result */}
            <div
              style={{
                opacity: interpolate(frame, [2200, 2250], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
                marginTop: 30,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  fontSize: 64,
                  fontFamily: "'Courier New', monospace",
                  color: COLORS.tangent,
                  fontWeight: 700,
                  padding: "16px 48px",
                  background: `${COLORS.tangent}15`,
                  border: `2px solid ${COLORS.tangent}50`,
                  borderRadius: 16,
                  textShadow: `0 0 30px ${COLORS.tangent}40`,
                }}
              >
                f′(1) = 2
              </div>
            </div>
          </div>
        )}

        <SubtitleBar subtitles={subtitles} />
      </Background>
    </AbsoluteFill>
  );
};
