import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { COLORS, MATH } from "../data/config";
import { Background, SceneTitle } from "../components/SharedUI";
import { CoordinateSystem, createCoordMapper } from "../components/CoordinateSystem";
import { Parabola } from "../components/Parabola";
import { SubtitleBar, SubtitleEntry } from "../components/SubtitleBar";

/**
 * SCENE 1 — HOOK (0:00–0:35, 1050 frames at 30fps)
 *
 * Opens with the question: "How can we find the exact slope of a curve at just one point?"
 * Shows a parabola with two points and a secant line.
 */

const GRAPH_W = 750;
const GRAPH_H = 650;
const X_RANGE: [number, number] = [-0.5, 4];
const Y_RANGE: [number, number] = [-0.5, 5];

const subtitles: SubtitleEntry[] = [
  { startFrame: 15, endFrame: 120, text: "Imagine you're driving along a winding road." },
  { startFrame: 140, endFrame: 270, text: "Your speedometer shows your speed at this exact moment." },
  { startFrame: 290, endFrame: 450, text: "But how does mathematics capture that precise, instantaneous speed?" },
  { startFrame: 470, endFrame: 650, text: "How can we find the exact slope of a curve... at just one point?" },
  { startFrame: 680, endFrame: 850, text: "This is a parabola. Two points on it are connected by a straight line — a secant." },
  { startFrame: 870, endFrame: 1040, text: "What happens as these two points get closer and closer together?" },
];

export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { toSvgX, toSvgY } = createCoordMapper(X_RANGE, Y_RANGE, GRAPH_W, GRAPH_H);

  // Phase timing
  const questionPhase = frame < 470;  // Question text phase
  const graphPhase = frame >= 400;    // Graph appears

  // Question text animation
  const questionOpacity = interpolate(
    frame,
    [15, 40, 450, 500],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Graph fade in
  const graphOpacity = interpolate(
    frame,
    [400, 460],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Secant line: B moves slightly toward A over time
  const hValue = interpolate(
    frame,
    [600, 1000],
    [2, 0.8],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ax = 1, ay = MATH.f(1);
  const bx = 1 + hValue, by = MATH.f(1 + hValue);

  // Extend secant line
  const slope = (by - ay) / (bx - ax);
  const lineX1 = -0.3, lineY1 = ay + slope * (lineX1 - ax);
  const lineX2 = 3.8, lineY2 = ay + slope * (lineX2 - ax);

  // "?" animation
  const questionMarkPulse = 1 + 0.08 * Math.sin(frame * 0.1);

  return (
    <AbsoluteFill>
      <Background>
        {/* Title question */}
        {questionPhase && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${questionMarkPulse})`,
              opacity: questionOpacity,
              textAlign: "center",
              width: "80%",
            }}
          >
            <div
              style={{
                fontSize: 52,
                fontFamily: "'Georgia', serif",
                color: COLORS.text,
                lineHeight: 1.4,
                fontWeight: 700,
              }}
            >
              How can we find the{" "}
              <span style={{ color: COLORS.cyan }}>exact slope</span>
              {" "}of a curve
              <br />
              at just{" "}
              <span style={{ color: COLORS.secant }}>one point</span>?
            </div>
          </div>
        )}

        {/* Graph section */}
        {graphPhase && (
          <div
            style={{
              position: "absolute",
              top: 100,
              left: "50%",
              transform: "translateX(-50%)",
              opacity: graphOpacity,
            }}
          >
            <svg width={GRAPH_W} height={GRAPH_H}>
              <CoordinateSystem
                xRange={X_RANGE}
                yRange={Y_RANGE}
                width={GRAPH_W}
                height={GRAPH_H}
                fadeIn={true}
                fadeInStart={0}
                fadeInDuration={30}
              />
              <Parabola
                xRange={X_RANGE}
                yRange={Y_RANGE}
                width={GRAPH_W}
                height={GRAPH_H}
                drawStart={15}
                drawDuration={40}
              />
              {/* Secant line */}
              {frame >= 550 && (
                <line
                  x1={toSvgX(lineX1)}
                  y1={toSvgY(Math.max(Y_RANGE[0], Math.min(Y_RANGE[1], lineY1)))}
                  x2={toSvgX(lineX2)}
                  y2={toSvgY(Math.max(Y_RANGE[0], Math.min(Y_RANGE[1], lineY2)))}
                  stroke={COLORS.secant}
                  strokeWidth={3}
                  opacity={interpolate(frame, [550, 580], [0, 0.9], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}
                />
              )}
              {/* Point A */}
              {frame >= 500 && (
                <g
                  opacity={interpolate(frame, [500, 520], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}
                >
                  <circle cx={toSvgX(ax)} cy={toSvgY(ay)} r={10} fill={COLORS.pointA} stroke="#fff" strokeWidth={2} />
                  <text x={toSvgX(ax) - 25} y={toSvgY(ay) - 18} fill={COLORS.text} fontSize={16} fontFamily="monospace" fontWeight="bold">
                    A
                  </text>
                </g>
              )}
              {/* Point B */}
              {frame >= 530 && (
                <g
                  opacity={interpolate(frame, [530, 550], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}
                >
                  <circle cx={toSvgX(bx)} cy={toSvgY(by)} r={10} fill={COLORS.pointB} stroke="#fff" strokeWidth={2} />
                  <text x={toSvgX(bx) + 12} y={toSvgY(by) - 12} fill={COLORS.text} fontSize={16} fontFamily="monospace" fontWeight="bold">
                    B
                  </text>
                </g>
              )}
            </svg>

            {/* Label */}
            {frame >= 650 && (
              <div
                style={{
                  textAlign: "center",
                  marginTop: 20,
                  opacity: interpolate(frame, [650, 680], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  fontSize: 24,
                  color: COLORS.textSecondary,
                  fontFamily: "'Georgia', serif",
                }}
              >
                f(x) = x² &nbsp;•&nbsp;{" "}
                <span style={{ color: COLORS.secant }}>Secant line</span>
                {" "}connects two points
              </div>
            )}
          </div>
        )}

        <SubtitleBar subtitles={subtitles} />
      </Background>
    </AbsoluteFill>
  );
};
