
/**
 * Student Configuration
 */
export const STUDENT_CONFIG = {
  studentName: "Dhavika Bika",
  studentId: "E25B070892",
  universityName: "Newton School of Technology",
  courseName: "M3 — Linear Algebra and Calculus",
  assessmentTitle: "Internal Assessment — Animation Video",
  projectTitle: "From Secant to Tangent: Understanding Derivatives Visually",
  submissionDate: "November 2026",
};

/**
 * Video Configuration
 */
export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  // Intro title card: 20 seconds
  scene0Frames: 30 * 20,     // 0:00–0:20 = 600 frames
  scene1Frames: 30 * 35,     // 0:20–0:55
  scene2Frames: 30 * 35,     // 0:55–1:30
  scene3Frames: 30 * 50,     // 1:30–2:20
  scene4Frames: 30 * 80,     // 2:20–3:40
  scene5Frames: 30 * 70,     // 3:40–4:50
  scene6Frames: 30 * 30,     // 4:50–5:20
};

export const TOTAL_FRAMES =
  VIDEO_CONFIG.scene0Frames +
  VIDEO_CONFIG.scene1Frames +
  VIDEO_CONFIG.scene2Frames +
  VIDEO_CONFIG.scene3Frames +
  VIDEO_CONFIG.scene4Frames +
  VIDEO_CONFIG.scene5Frames +
  VIDEO_CONFIG.scene6Frames;

/**
 * Color Palette
 */
export const COLORS = {
  background: "#0a0e1a",
  backgroundGradient1: "#0a0e1a",
  backgroundGradient2: "#111827",
  text: "#ffffff",
  textSecondary: "#94a3b8",
  cyan: "#06b6d4",
  electricBlue: "#3b82f6",
  accent: "#06b6d4",
  secant: "#f97316",
  tangent: "#22c55e",
  curve: "#06b6d4",
  pointA: "#f97316",
  pointB: "#3b82f6",
  grid: "#1e293b",
  axis: "#475569",
  highlight: "#fbbf24",
  formula: "#e2e8f0",
};

/**
 * Mathematical constants for f(x) = x²
 */
export const MATH = {
  f: (x: number) => x * x,
  pointA: { x: 1, y: 1 },
  tangentSlope: 2,
  tangentEquation: "y = 2x − 1",
  hValues: [2, 1.5, 1, 0.5, 0.25, 0.1, 0.05, 0.01],
};
