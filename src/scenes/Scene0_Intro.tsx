import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../data/config";
import { STUDENT_CONFIG } from "../data/config";
import { Background } from "../components/SharedUI";

/**
 * SCENE 0 — TITLE / STUDENT INTRODUCTION (~20 seconds, 600 frames at 30fps)
 *
 * Shows student name, ID, university, course, and project title
 * so the professor immediately knows who submitted this.
 */

export const Scene0_Intro: React.FC = () => {
  const frame = useCurrentFrame();

  // University name fade in
  const uniOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const uniY = interpolate(frame, [20, 50], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Course name
  const courseOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Divider line
  const lineWidth = interpolate(frame, [100, 160], [0, 400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Project title
  const titleOpacity = interpolate(frame, [140, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(frame, [140, 180], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Student info
  const studentOpacity = interpolate(frame, [240, 280], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "Presented by" label
  const presentedOpacity = interpolate(frame, [210, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Submission date
  const dateOpacity = interpolate(frame, [310, 340], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Final fade out before scene 1
  const fadeOut = interpolate(frame, [520, 590], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            width: "80%",
            opacity: fadeOut,
          }}
        >
          {/* University */}
          <div
            style={{
              opacity: uniOpacity,
              transform: `translateY(${uniY}px)`,
              fontSize: 22,
              fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
              color: COLORS.textSecondary,
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            {STUDENT_CONFIG.universityName}
          </div>

          {/* Course */}
          <div
            style={{
              opacity: courseOpacity,
              fontSize: 18,
              fontFamily: "'Segoe UI', sans-serif",
              color: COLORS.textSecondary,
              marginBottom: 30,
            }}
          >
            {STUDENT_CONFIG.courseName} — {STUDENT_CONFIG.assessmentTitle}
          </div>

          {/* Divider */}
          <div
            style={{
              width: lineWidth,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, transparent)`,
              margin: "0 auto 30px auto",
            }}
          />

          {/* Project Title */}
          <div
            style={{
              opacity: titleOpacity,
              transform: `scale(${titleScale})`,
              marginBottom: 50,
            }}
          >
            <div
              style={{
                fontSize: 48,
                fontFamily: "'Georgia', serif",
                fontWeight: 700,
                color: COLORS.text,
                lineHeight: 1.3,
              }}
            >
              From{" "}
              <span style={{ color: COLORS.secant }}>Secant</span> to{" "}
              <span style={{ color: COLORS.tangent }}>Tangent</span>
            </div>
            <div
              style={{
                fontSize: 30,
                fontFamily: "'Georgia', serif",
                color: COLORS.cyan,
                marginTop: 10,
              }}
            >
              Understanding Derivatives Visually
            </div>
          </div>

          {/* Presented by */}
          <div
            style={{
              opacity: presentedOpacity,
              fontSize: 14,
              fontFamily: "'Segoe UI', sans-serif",
              color: COLORS.textSecondary,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Presented by
          </div>

          {/* Student Name */}
          <div
            style={{
              opacity: studentOpacity,
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontFamily: "'Georgia', serif",
                fontWeight: 700,
                color: COLORS.text,
                marginBottom: 8,
              }}
            >
              {STUDENT_CONFIG.studentName}
            </div>
            <div
              style={{
                fontSize: 20,
                fontFamily: "'Courier New', monospace",
                color: COLORS.cyan,
              }}
            >
              {STUDENT_CONFIG.studentId}
            </div>
          </div>

          {/* Date */}
          <div
            style={{
              opacity: dateOpacity,
              fontSize: 16,
              fontFamily: "'Segoe UI', sans-serif",
              color: COLORS.textSecondary,
              marginTop: 30,
            }}
          >
            {STUDENT_CONFIG.submissionDate}
          </div>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
