import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, MATH } from "../data/config";
import { Background, SceneTitle } from "../components/SharedUI";
import { CoordinateSystem, createCoordMapper } from "../components/CoordinateSystem";
import { Parabola } from "../components/Parabola";
import { SubtitleBar, SubtitleEntry } from "../components/SubtitleBar";

/**
 * SCENE 5 — INTERPRETATION (3:20–4:30, 2100 frames at 30fps)
 *
 * Show the tangent line at A, its slope = 2, derive y = 2x − 1,
 * explain geometric meaning of instantaneous rate of change.
 */

const GRAPH_W = 800;
const GRAPH_H = 650;
const X_RANGE: [number, number] = [-1, 4.5];
const Y_RANGE: [number, number] = [-2, 6];

const subtitles: SubtitleEntry[] = [
  { startFrame: 10, endFrame: 170, text: "We found that the derivative of f(x) = x² at x = 1 is 2." },
  { startFrame: 200, endFrame: 380, text: "This means the tangent line at the point (1, 1) has a slope of exactly 2." },
  { startFrame: 410, endFrame: 600, text: "Using the point-slope form: y minus 1 equals 2 times (x minus 1)." },
  { startFrame: 630, endFrame: 820, text: "Simplifying: y equals 2x minus 1. This is the equation of the tangent line." },
  { startFrame: 850, endFrame: 1080, text: "Geometrically, this green line just touches the parabola at point A, without crossing it nearby." },
  { startFrame: 1110, endFrame: 1350, text: "The slope of 2 means: for every 1 unit we move right, the curve rises by 2 units at this point." },
  { startFrame: 1380, endFrame: 1600, text: "This is the instantaneous rate of change — the speed of the function at that exact moment." },
  { startFrame: 1630, endFrame: 1850, text: "Unlike the average rate between two points, this captures the behavior at a single instant." },
  { startFrame: 1880, endFrame: 2090, text: "The derivative transforms a global question about change into a precise local answer." },
];

export const Scene5_Interpretation: React.FC = () => {
  const frame = useCurrentFrame();
  const { toSvgX, toSvgY } = createCoordMapper(X_RANGE, Y_RANGE, GRAPH_W, GRAPH_H);

  const ax = MATH.pointA.x;
  const ay = MATH.pointA.y;
  const slope = MATH.tangentSlope;

  // Tangent line endpoints
  const tanX1 = X_RANGE[0];
  const tanY1 = ay + slope * (tanX1 - ax);
  const tanX2 = X_RANGE[1];
  const tanY2 = ay + slope * (tanX2 - ax);

  const clampY = (y: number) => Math.max(Y_RANGE[0] - 1, Math.min(Y_RANGE[1] + 1, y));

  // Tangent line draw
  const tangentOpacity = interpolate(frame, [200, 260], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Slope triangle
  const triangleOpacity = interpolate(frame, [1100, 1150], [0, 0.8], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Equation derivation phase
  const eqPhase = frame >= 400;

  return (
    <AbsoluteFill>
      <Background>
        <SceneTitle title="Geometric Interpretation" fadeInStart={5} fontSize={42} />

        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", marginTop: 110, gap: 50 }}>
          {/* Graph */}
          <svg width={GRAPH_W} height={GRAPH_H}>
            <CoordinateSystem
              xRange={X_RANGE}
              yRange={Y_RANGE}
              width={GRAPH_W}
              height={GRAPH_H}
              fadeIn={true}
              fadeInStart={0}
              fadeInDuration={25}
            />
            <Parabola
              xRange={X_RANGE}
              yRange={Y_RANGE}
              width={GRAPH_W}
              height={GRAPH_H}
              drawStart={20}
              drawDuration={40}
            />

            {/* Tangent line */}
            <line
              x1={toSvgX(tanX1)}
              y1={toSvgY(clampY(tanY1))}
              x2={toSvgX(tanX2)}
              y2={toSvgY(clampY(tanY2))}
              stroke={COLORS.tangent}
              strokeWidth={3}
              opacity={tangentOpacity}
            />

            {/* Point A */}
            <g opacity={interpolate(frame, [60, 85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <circle cx={toSvgX(ax)} cy={toSvgY(ay)} r={14} fill={COLORS.pointA} opacity={0.2} />
              <circle cx={toSvgX(ax)} cy={toSvgY(ay)} r={8} fill={COLORS.pointA} stroke="#fff" strokeWidth={2} />
              <text x={toSvgX(ax) + 15} y={toSvgY(ay) - 15} fill={COLORS.text} fontSize={18} fontFamily="monospace" fontWeight="bold">
                A(1, 1)
              </text>
            </g>

            {/* Slope triangle */}
            {frame >= 1100 && (
              <g opacity={triangleOpacity}>
                {/* Horizontal: 1 unit right */}
                <line
                  x1={toSvgX(1)}
                  y1={toSvgY(1)}
                  x2={toSvgX(2)}
                  y2={toSvgY(1)}
                  stroke={COLORS.highlight}
                  strokeWidth={2}
                  strokeDasharray="6,4"
                />
                {/* Vertical: 2 units up */}
                <line
                  x1={toSvgX(2)}
                  y1={toSvgY(1)}
                  x2={toSvgX(2)}
                  y2={toSvgY(3)}
                  stroke={COLORS.highlight}
                  strokeWidth={2}
                  strokeDasharray="6,4"
                />
                {/* Labels */}
                <text x={(toSvgX(1) + toSvgX(2)) / 2} y={toSvgY(1) + 25} fill={COLORS.highlight} fontSize={16} fontFamily="monospace" textAnchor="middle">
                  Δx = 1
                </text>
                <text x={toSvgX(2) + 15} y={(toSvgY(1) + toSvgY(3)) / 2} fill={COLORS.highlight} fontSize={16} fontFamily="monospace">
                  Δy = 2
                </text>
              </g>
            )}

            {/* Tangent line label */}
            {frame >= 650 && (
              <text
                x={toSvgX(2.8)}
                y={toSvgY(ay + slope * (2.8 - ax)) - 15}
                fill={COLORS.tangent}
                fontSize={18}
                fontFamily="monospace"
                fontWeight="bold"
                opacity={interpolate(frame, [650, 690], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                })}
              >
                y = 2x − 1
              </text>
            )}
          </svg>

          {/* Right panel: Equation derivation */}
          <div style={{ width: 480, paddingTop: 20 }}>
            {/* Result banner */}
            <div
              style={{
                opacity: interpolate(frame, [80, 120], [0, 1], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                }),
                background: `${COLORS.tangent}12`,
                border: `1px solid ${COLORS.tangent}30`,
                borderRadius: 12,
                padding: "18px 24px",
                marginBottom: 30,
              }}
            >
              <div style={{ fontSize: 20, color: COLORS.textSecondary, fontFamily: "'Georgia', serif" }}>
                We found:
              </div>
              <div style={{ fontSize: 36, color: COLORS.tangent, fontFamily: "monospace", fontWeight: 700, marginTop: 6 }}>
                f′(1) = 2
              </div>
              <div style={{ fontSize: 18, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginTop: 8 }}>
                The slope at point A(1, 1) is <strong>2</strong>
              </div>
            </div>

            {/* Tangent equation derivation */}
            {eqPhase && (
              <div
                style={{
                  opacity: interpolate(frame, [400, 440], [0, 1], {
                    extrapolateLeft: "clamp", extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ fontSize: 20, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 16 }}>
                  Tangent line equation (point-slope form):
                </div>
                <div style={{ fontSize: 28, fontFamily: "monospace", color: COLORS.formula, marginBottom: 12 }}>
                  y − 1 = 2(x − 1)
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontFamily: "monospace",
                    color: COLORS.formula,
                    marginBottom: 12,
                    opacity: interpolate(frame, [520, 560], [0, 1], {
                      extrapolateLeft: "clamp", extrapolateRight: "clamp",
                    }),
                  }}
                >
                  y = 2x − 2 + 1
                </div>
                <div
                  style={{
                    fontSize: 36,
                    fontFamily: "monospace",
                    color: COLORS.tangent,
                    fontWeight: 700,
                    marginTop: 10,
                    opacity: interpolate(frame, [620, 660], [0, 1], {
                      extrapolateLeft: "clamp", extrapolateRight: "clamp",
                    }),
                  }}
                >
                  y = 2x − 1
                </div>
              </div>
            )}

            {/* Geometric meaning */}
            {frame >= 1300 && (
              <div
                style={{
                  marginTop: 40,
                  opacity: interpolate(frame, [1300, 1350], [0, 1], {
                    extrapolateLeft: "clamp", extrapolateRight: "clamp",
                  }),
                  background: `${COLORS.cyan}10`,
                  border: `1px solid ${COLORS.cyan}25`,
                  borderRadius: 12,
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontSize: 20, color: COLORS.cyan, fontFamily: "'Georgia', serif", fontWeight: 700, marginBottom: 8 }}>
                  Geometric Meaning
                </div>
                <div style={{ fontSize: 17, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", lineHeight: 1.6 }}>
                  The tangent line represents the <strong style={{ color: COLORS.text }}>best linear approximation</strong> to the curve at the point A.
                  Its slope of <span style={{ color: COLORS.tangent, fontWeight: 700 }}>2</span> is the <strong style={{ color: COLORS.text }}>instantaneous rate of change</strong> — the
                  "speed" of the function at exactly x = 1.
                </div>
              </div>
            )}
          </div>
        </div>

        <SubtitleBar subtitles={subtitles} />
      </Background>
    </AbsoluteFill>
  );
};
