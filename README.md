# From Secant to Tangent: Understanding Derivatives Visually

> **M3 — Linear Algebra and Calculus — Internal Assessment**

A professionally animated educational video explaining how a secant line approaches a tangent line, and how this process defines the derivative as the instantaneous rate of change.

---

## 📁 Project Structure

```
M3_Secant_To_Tangent/
├── public/
│   ├── audio/              # Voice-over audio files (add .mp3/.wav here)
│   └── assets/             # Static assets (images, fonts)
├── src/
│   ├── scenes/
│   │   ├── Scene1_Hook.tsx
│   │   ├── Scene2_Introduction.tsx
│   │   ├── Scene3_VisualIntuition.tsx
│   │   ├── Scene4_WorkedExample.tsx
│   │   ├── Scene5_Interpretation.tsx
│   │   └── Scene6_Summary.tsx
│   ├── components/
│   │   ├── AnimatedText.tsx
│   │   ├── CoordinateSystem.tsx
│   │   ├── LabeledPoint.tsx
│   │   ├── Parabola.tsx
│   │   ├── SharedUI.tsx
│   │   └── SubtitleBar.tsx
│   ├── data/
│   │   └── config.ts        # ⚙️ Student info & video configuration
│   ├── Root.tsx
│   └── index.ts
├── scripts/
│   └── generate_storyboard.py
├── output/                   # Rendered video output
├── storyboard.pdf            # Generated storyboard document
├── narration_script.txt      # Complete narration text
├── subtitles.srt             # SRT subtitle file
├── package.json
├── tsconfig.json
├── remotion.config.ts
└── README.md                 # This file
```

---

## 🚀 Quick Start

### Prerequisites

| Tool     | Version     | Purpose                |
|----------|-------------|------------------------|
| Node.js  | ≥ 18        | Runtime                |
| npm      | ≥ 9         | Package manager        |
| Python 3 | ≥ 3.8       | Storyboard PDF         |
| FFmpeg   | ≥ 5.0       | Video rendering        |

### Installation

```bash
# 1. Install Node dependencies
cd M3_Secant_To_Tangent
npm install

# 2. Install Python dependency (for storyboard)
pip3 install reportlab

# 3. Install FFmpeg (if not already installed)
brew install ffmpeg        # macOS
# sudo apt install ffmpeg  # Ubuntu/Debian
```

---

## ⚙️ Configuration

**Before rendering**, edit `src/data/config.ts` to fill in your details:

```typescript
export const STUDENT_CONFIG = {
  studentName: "YOUR_NAME_HERE",        // ← Your name
  studentId: "YOUR_STUDENT_ID_HERE",    // ← Your student ID
  universityName: "YOUR_UNIVERSITY_HERE", // ← Your university
  courseName: "M3 — Linear Algebra and Calculus",
  ...
};
```

---

## 🎬 Usage

### Preview in Browser (Remotion Studio)

```bash
npm start
# or
npx remotion studio
```

This opens an interactive preview at `http://localhost:3000` where you can:
- Scrub through the timeline
- Preview individual scenes
- Inspect animations frame-by-frame

### Render Final Video

```bash
npm run render
```

Output: `output/SecantToTangent_Final.mp4`

**Render options:**
```bash
# Full quality render
npx remotion render SecantToTangent output/SecantToTangent_Final.mp4 --codec h264

# Quick preview (every other frame)
npm run render-preview

# Render a single scene
npx remotion render Scene3-VisualIntuition output/scene3_preview.mp4 --codec h264
```

### Generate Storyboard PDF

```bash
npm run storyboard
# or
python3 scripts/generate_storyboard.py
```

Output: `storyboard.pdf`

---

## 🎞️ Scene Breakdown

| Scene | Title                  | Time        | Frames | Description                                      |
|-------|------------------------|-------------|--------|--------------------------------------------------|
| 1     | Hook                   | 0:00–0:35   | 1050   | Provocative question + parabola with secant       |
| 2     | Concept Introduction   | 0:35–1:10   | 1050   | Derivative, secant, tangent definitions            |
| 3     | Visual Intuition       | 1:10–2:00   | 1500   | Animated B→A convergence, secant→tangent          |
| 4     | Worked Example         | 2:00–3:20   | 2400   | Full algebraic derivation, step by step           |
| 5     | Interpretation         | 3:20–4:30   | 2100   | Tangent line equation, geometric meaning          |
| 6     | Summary & Credits      | 4:30–5:00   | 900    | Three takeaways + credits                         |

**Total: 9000 frames @ 30 fps = 5 minutes**

---

## 📐 Mathematical Content

**Function:** f(x) = x²

**Derivative at x = 1:**
```
m_secant = [f(1+h) - f(1)] / h
         = [(1+h)² - 1] / h
         = [1 + 2h + h² - 1] / h
         = (2h + h²) / h
         = 2 + h       (h ≠ 0)

f'(1) = lim(h→0)(2 + h) = 2
```

**Tangent line:** y − 1 = 2(x − 1) → **y = 2x − 1**

> ⚠️ **Note:** h is never set to 0 inside the slope formula. The limit is taken only after algebraic simplification cancels h from the denominator.

---

## 🎤 Adding Voice-Over

1. Record audio following `narration_script.txt`
2. Place the audio file in `public/audio/narration.mp3`
3. Import and add the `<Audio>` component in `Root.tsx`:

```tsx
import { Audio } from "remotion";

// Inside FullVideo component:
<Audio src={staticFile("audio/narration.mp3")} />
```

---

## 📋 Deliverables Checklist

- [x] Six animated Remotion scenes
- [x] Mathematically accurate SVG graph
- [x] Animated point B movement and secant line
- [x] Step-by-step algebraic derivation
- [x] Complete narration script (`narration_script.txt`)
- [x] SRT subtitles (`subtitles.srt`)
- [x] Storyboard PDF (`storyboard.pdf`)
- [x] Student configuration file (`src/data/config.ts`)
- [x] README with full instructions
- [ ] Voice-over audio (record from narration script)
- [ ] Final MP4 render (`output/SecantToTangent_Final.mp4`)

---

## 📚 References

1. James Stewart, *Calculus: Early Transcendentals*, 8th Edition, Cengage Learning (2015)
2. 3Blue1Brown, "The Essence of Calculus" — YouTube Series (2017)

---

## 🤖 AI Tools Disclosure

This project was developed with assistance from AI tools for code generation and animation scripting. All mathematical content, derivations, and educational narratives were reviewed and verified for accuracy.

---

## 📄 License

This project is an academic submission. All code is original work created for the M3 Internal Assessment.
