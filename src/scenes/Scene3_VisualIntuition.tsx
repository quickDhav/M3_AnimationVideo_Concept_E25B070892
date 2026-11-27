import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { COLORS, MATH } from "../data/config";
import { Background, SceneTitle } from "../components/SharedUI";
import { CoordinateSystem, createCoordMapper } from "../components/CoordinateSystem";
import { Parabola } from "../components/Parabola";
import { SubtitleBar, SubtitleEntry } from "../components/SubtitleBar";

/**
 * SCENE 3 — VISUAL INTUITION (1:10–2:00, 1500 frames at 30fps)
 *
 * Draw the parabola, mark A=(1,1) and B=(1+h,(1+h)²),
 * animate B moving toward A, show secant rotating to tangent,
 * display changing h values.
 */

const GRAPH_W = 850;
const GRAPH_H = 700;
const X_RANGE: [number, number] = [-0.5, 4.5];
const Y_RANGE: [number, number] = [-0.5, 6];

const subtitles: SubtitleEntry[] = [
  { startFrame: 10, endFrame: 160, text: "Here's our parabola: f of x equals x squared." },
  { startFrame: 180, endFrame: 330, text: "Let's fix a point A at (1, 1) on the curve." },
  { startFrame: 350, endFrame: 520, text: "And place another point B at (1 + h, (1+h)²), where h is a positive number." },
  { startFrame: 540, endFrame: 700, text: "The orange secant line connects A and B, with slope equal to the average rate of change." },
  { startFrame: 720, endFrame: 920, text: "Now watch what happens as h gets smaller — as B slides closer to A." },
  { startFrame: 940, endFrame: 1120, text: "The secant line rotates... it's approaching a specific position." },
  { startFrame: 1140, endFrame: 1340, text: "That limiting position is the tangent line — shown in green. Its slope is the derivative." },
  { startFrame: 1360, endFrame: 1490, text: "Notice: we never let h equal zero. We observe the trend as h approaches zero." },
];

export const Scene3_VisualIntuition: React.FC = () => {
  const frame = useCurrentFrame();
  const { toSvgX, toSvgY } = createCoordMapper(X_RANGE, Y_RANGE, GRAPH_W, GRAPH_H);

  // Phase timing
  const parabolaDrawStart = 30;
  const pointAAppear = 180;
  const pointBAppear = 350;
  const secantAppear = 500;
  const animationStart = 650;
  const animationEnd = 1250;
  const tangentAppear = 1150;

  // h value animation: starts at 2, decreases toward 0.01
  const hAnimated = frame < animationStart
    ? 2
    : frame > animationEnd
      ? 0.05
      : interpolate(
          frame,
          [animationStart, animationEnd],
          [2, 0.05],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: (t) => 1 - Math.pow(1 - t, 2.5),
          }
        );

  // Stepped h values for display
  const hSteps = [2, 1.5, 1, 0.5, 0.25, 0.1, 0.05];
  const currentStepIdx = hSteps.findIndex((v) => hAnimated <= v + 0.01);
  const displayH = hAnimated > 0.08 ? Number(hAnimated.toFixed(2)) : 0.05;

  const ax = MATH.pointA.x;
  const ay = MATH.pointA.y;
  const bx = ax + hAnimated;
  const by = MATH.f(bx);

  // Secant slope (safe, h ≠ 0)
  const secantSlope = hAnimated > 0.001 ? (by - ay) / (bx - ax) : MATH.tangentSlope;

  // Extend secant line across graph
  const extX1 = X_RANGE[0];
  const extY1 = ay + secantSlope * (extX1 - ax);
  const extX2 = X_RANGE[1];
  const extY2 = ay + secantSlope * (extX2 - ax);

  // Tangent line (slope = 2)
  const tanY1 = ay + MATH.tangentSlope * (extX1 - ax);
  const tanY2 = ay + MATH.tangentSlope * (extX2 - ax);

  // Clamp line to viewport
  const clampY = (y: number) => Math.max(Y_RANGE[0] - 1, Math.min(Y_RANGE[1] + 1, y));

  // Secant line opacity
  const secantOpacity = interpolate(frame, [secantAppear, secantAppear + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tangent line opacity
  const tangentOpacity = interpolate(frame, [tangentAppear, tangentAppear + 40], [0, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // h display
  const slopeDisplay = secantSlope.toFixed(3);

  return (
    <AbsoluteFill>
      <Background>
        <SceneTitle title="Visual Intuition" fadeInStart={5} fontSize={42} />

        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", marginTop: 100, gap: 60 }}>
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
              drawStart={parabolaDrawStart}
              drawDuration={50}
            />

            {/* Tangent line (green, behind secant) */}
            {frame >= tangentAppear && (
              <line
                x1={toSvgX(extX1)}
                y1={toSvgY(clampY(tanY1))}
                x2={toSvgX(extX2)}
                y2={toSvgY(clampY(tanY2))}
                stroke={COLORS.tangent}
                strokeWidth={3}
                opacity={tangentOpacity}
                strokeDasharray="12,6"
              />
            )}

            {/* Secant line (orange) */}
            {frame >= secantAppear && (
              <line
                x1={toSvgX(extX1)}
                y1={toSvgY(clampY(extY1))}
                x2={toSvgX(extX2)}
                y2={toSvgY(clampY(extY2))}
                stroke={COLORS.secant}
                strokeWidth={3}
                opacity={secantOpacity}
              />
            )}

            {/* Point A */}
            {frame >= pointAAppear && (
              <g
                opacity={interpolate(frame, [pointAAppear, pointAAppear + 20], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              >
                <circle cx={toSvgX(ax)} cy={toSvgY(ay)} r={12} fill={COLORS.pointA} opacity={0.25} />
                <circle cx={toSvgX(ax)} cy={toSvgY(ay)} r={8} fill={COLORS.pointA} stroke="#fff" strokeWidth={2} />
                <text x={toSvgX(ax) - 30} y={toSvgY(ay) - 18} fill={COLORS.text} fontSize={18} fontFamily="monospace" fontWeight="bold">
                  A(1, 1)
                </text>
              </g>
            )}

            {/* Point B */}
            {frame >= pointBAppear && (
              <g
                opacity={interpolate(frame, [pointBAppear, pointBAppear + 20], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              >
                <circle cx={toSvgX(bx)} cy={toSvgY(by)} r={12} fill={COLORS.pointB} opacity={0.25} />
                <circle cx={toSvgX(bx)} cy={toSvgY(by)} r={8} fill={COLORS.pointB} stroke="#fff" strokeWidth={2} />
                <text x={toSvgX(bx) + 12} y={toSvgY(by) - 12} fill={COLORS.text} fontSize={16} fontFamily="monospace" fontWeight="bold">
                  B
                </text>
              </g>
            )}

            {/* Dashed vertical line from B to x-axis */}
            {frame >= pointBAppear && frame < 1300 && (
              <line
                x1={toSvgX(bx)}
                y1={toSvgY(by)}
                x2={toSvgX(bx)}
                y2={toSvgY(0)}
                stroke={COLORS.pointB}
                strokeWidth={1}
                strokeDasharray="4,4"
                opacity={0.4}
              />
            )}

            {/* h bracket */}
            {frame >= secantAppear && frame < 1300 && (
              <g opacity={0.7}>
                <line
                  x1={toSvgX(ax)}
                  y1={toSvgY(0) + 30}
                  x2={toSvgX(bx)}
                  y2={toSvgY(0) + 30}
                  stroke={COLORS.highlight}
                  strokeWidth={2}
                />
                <text
                  x={(toSvgX(ax) + toSvgX(bx)) / 2}
                  y={toSvgY(0) + 50}
                  fill={COLORS.highlight}
                  fontSize={18}
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  h = {displayH}
                </text>
              </g>
            )}
          </svg>

          {/* Info panel */}
          <div style={{ width: 420, paddingTop: 40 }}>
            {frame >= pointBAppear && (
              <div
                style={{
                  opacity: interpolate(frame, [pointBAppear, pointBAppear + 30], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ fontSize: 20, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 20 }}>
                  Point B coordinates:
                </div>
                <div style={{ fontSize: 24, color: COLORS.text, fontFamily: "monospace", marginBottom: 30, background: `${COLORS.pointB}15`, padding: "12px 20px", borderRadius: 8, border: `1px solid ${COLORS.pointB}30` }}>
                  B = ({bx.toFixed(2)}, {by.toFixed(2)})
                </div>
              </div>
            )}

            {frame >= secantAppear && (
              <div
                style={{
                  opacity: interpolate(frame, [secantAppear, secantAppear + 30], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ fontSize: 20, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 10 }}>
                  <span style={{ color: COLORS.secant }}>Secant</span> slope:
                </div>
                <div style={{ fontSize: 28, color: COLORS.secant, fontFamily: "monospace", marginBottom: 30 }}>
                  m = {slopeDisplay}
                </div>
              </div>
            )}

            {frame >= animationStart && (
              <div
                style={{
                  opacity: interpolate(frame, [animationStart, animationStart + 30], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ fontSize: 20, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginBottom: 10 }}>
                  Current h value:
                </div>
                <div style={{
                  fontSize: 42,
                  color: COLORS.highlight,
                  fontFamily: "monospace",
                  fontWeight: 700,
                }}>
                  h = {displayH}
                </div>
              </div>
            )}

            {frame >= tangentAppear && (
              <div
                style={{
                  marginTop: 30,
                  opacity: interpolate(frame, [tangentAppear, tangentAppear + 40], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  background: `${COLORS.tangent}15`,
                  padding: "16px 20px",
                  borderRadius: 8,
                  border: `1px solid ${COLORS.tangent}30`,
                }}
              >
                <div style={{ fontSize: 20, color: COLORS.tangent, fontFamily: "'Georgia', serif", fontWeight: 700 }}>
                  As h → 0, the secant approaches the tangent
                </div>
                <div style={{ fontSize: 18, color: COLORS.textSecondary, fontFamily: "'Georgia', serif", marginTop: 8 }}>
                  Tangent slope → 2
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
