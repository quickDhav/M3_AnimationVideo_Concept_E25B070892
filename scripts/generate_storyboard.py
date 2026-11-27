#!/usr/bin/env python3
"""
Storyboard PDF Generator
========================
Generates a 6-scene storyboard PDF for the M3 Internal Assessment.
Uses reportlab (pip install reportlab).
"""

import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, cm
from reportlab.lib.colors import HexColor, white, black
from reportlab.pdfgen import canvas
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph
from reportlab.lib.enums import TA_LEFT, TA_CENTER

# Configuration
OUTPUT_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "storyboard.pdf")

COLORS = {
    "bg": HexColor("#0a0e1a"),
    "dark_card": HexColor("#111827"),
    "cyan": HexColor("#06b6d4"),
    "orange": HexColor("#f97316"),
    "green": HexColor("#22c55e"),
    "blue": HexColor("#3b82f6"),
    "yellow": HexColor("#fbbf24"),
    "text": HexColor("#e2e8f0"),
    "muted": HexColor("#94a3b8"),
    "white": white,
}

SCENES = [
    {
        "number": 1,
        "title": "HOOK",
        "time": "0:00 – 0:35",
        "duration": "35 seconds",
        "description": (
            "Opens with the question: 'How can we find the exact slope of a curve at just one point?' "
            "displayed in large serif typography on a dark background. The question fades as a coordinate "
            "system appears with the parabola f(x) = x². Two points A and B are marked on the curve, "
            "connected by an orange secant line."
        ),
        "visuals": [
            "Dark navy background with radial gradient",
            "Large question text with cyan and orange highlights",
            "Animated coordinate grid fade-in",
            "Cyan parabola drawn with stroke animation",
            "Points A(1,1) and B(3,9) with orange secant line",
        ],
        "narration": (
            "Imagine you're driving along a winding road. Your speedometer shows your speed at this exact moment. "
            "But how does mathematics capture that precise, instantaneous speed? How can we find the exact slope "
            "of a curve at just one point?"
        ),
        "math": "f(x) = x², secant through A and B",
    },
    {
        "number": 2,
        "title": "CONCEPT INTRODUCTION",
        "time": "0:35 – 1:10",
        "duration": "35 seconds",
        "description": (
            "Three concept cards appear: Derivative, Secant Line, and Tangent Line. Each has a colored "
            "accent and brief description. Below them, a visual comparison shows average vs instantaneous "
            "rate of change. The scene transitions to introduce f(x) = x² prominently."
        ),
        "visuals": [
            "Three concept cards with icons and color accents",
            "Average rate (Δy/Δx) → Instantaneous rate (dy/dx) comparison",
            "Large f(x) = x² reveal with cyan glow effect",
        ],
        "narration": (
            "A derivative measures how a function changes at any given point. A secant line gives the average "
            "rate of change. A tangent line gives the instantaneous rate of change. Let's explore with "
            "f(x) = x²."
        ),
        "math": "Derivative, secant line, tangent line definitions",
    },
    {
        "number": 3,
        "title": "VISUAL INTUITION",
        "time": "1:10 – 2:00",
        "duration": "50 seconds",
        "description": (
            "The parabola is drawn on a full coordinate system. Point A(1,1) is marked. Point B starts "
            "far from A and smoothly slides toward it. The secant line rotates as B approaches A. "
            "A side panel shows B's coordinates, the secant slope, and the current h value updating "
            "in real-time. When h becomes very small, the green tangent line appears."
        ),
        "visuals": [
            "Full animated coordinate system with labeled axes",
            "Cyan parabola with stroke-draw animation",
            "Orange point A fixed at (1,1)",
            "Blue point B sliding along curve toward A",
            "Orange secant line rotating smoothly",
            "Yellow h-bracket between points on x-axis",
            "Real-time h value display: 2 → 1 → 0.5 → 0.1 → 0.05",
            "Green dashed tangent line appears at the end",
            "Side info panel with live coordinates and slope",
        ],
        "narration": (
            "Watch as B slides closer to A. The secant line rotates toward a specific position — "
            "the tangent line. We never let h equal zero; we observe the trend as h approaches zero."
        ),
        "math": "h values: 2, 1.5, 1, 0.5, 0.25, 0.1, 0.05 — slope → 2",
    },
    {
        "number": 4,
        "title": "WORKED MATHEMATICAL EXAMPLE",
        "time": "2:00 – 3:20",
        "duration": "80 seconds",
        "description": (
            "Four phases of algebraic derivation. Each step animates in with a slide-in effect. "
            "Phase 1: Sets up the difference quotient. Phase 2: Expands (1+h)² and simplifies. "
            "Phase 3: Factors h and shows the cancellation with an h≠0 warning box. "
            "Phase 4: Takes the limit and reveals f'(1) = 2 in a highlighted result box."
        ),
        "visuals": [
            "Step-by-step algebra with monospace font",
            "Phase transitions with cross-fade",
            "Yellow highlight on the +1 and -1 cancellation",
            "Orange warning box: h ≠ 0",
            "Green highlighted result: 2 + h",
            "Large green result box: f'(1) = 2 with glow",
        ],
        "narration": (
            "Starting from [f(1+h) - f(1)] / h, we substitute, expand, cancel the 1's, factor h, "
            "cancel h (since h ≠ 0), get 2 + h, and take the limit to find f'(1) = 2."
        ),
        "math": (
            "m = [f(1+h) - f(1)] / h\n"
            "  = [(1+h)² - 1] / h\n"
            "  = [1 + 2h + h² - 1] / h\n"
            "  = (2h + h²) / h\n"
            "  = h(2 + h) / h\n"
            "  = 2 + h  (h ≠ 0)\n"
            "lim(h→0)(2+h) = 2\n"
            "f'(1) = 2"
        ),
    },
    {
        "number": 5,
        "title": "INTERPRETATION",
        "time": "3:20 – 4:30",
        "duration": "70 seconds",
        "description": (
            "The parabola is shown with the green tangent line at A(1,1). The right panel derives "
            "the tangent equation step by step. A slope triangle appears showing Δx=1, Δy=2. "
            "A geometric explanation box describes the meaning of instantaneous rate of change."
        ),
        "visuals": [
            "Parabola with green tangent line y = 2x - 1",
            "Point A(1,1) with glow effect",
            "Tangent equation derivation on right panel",
            "Yellow dashed slope triangle (Δx=1, Δy=2)",
            "Cyan info box: 'Geometric Meaning'",
            "Line label 'y = 2x - 1' on the tangent",
        ],
        "narration": (
            "The tangent at (1,1) has slope 2. Using point-slope form: y - 1 = 2(x-1), so y = 2x - 1. "
            "The slope of 2 means the curve rises 2 units for every 1 unit right. This is the "
            "instantaneous rate of change."
        ),
        "math": "y - 1 = 2(x - 1) → y = 2x - 1",
    },
    {
        "number": 6,
        "title": "SUMMARY AND CREDITS",
        "time": "4:30 – 5:00",
        "duration": "30 seconds",
        "description": (
            "Three numbered summary points with colored circles appear sequentially. "
            "Then credits fade in with student info, references, and AI tools disclosure."
        ),
        "visuals": [
            "Three summary points with orange/green/cyan numbered circles",
            "Cross-fade to credits screen",
            "Student name, ID, university",
            "References: Stewart Calculus, 3Blue1Brown",
            "AI tools disclosure",
        ],
        "narration": (
            "Key takeaways: 1) Secant = average rate of change. 2) Tangent = limit of secant. "
            "3) Derivative = instantaneous rate of change. Thank you for watching."
        ),
        "math": "Summary of all three key results",
    },
]


def create_storyboard_pdf():
    """Generate the storyboard PDF."""
    c = canvas.Canvas(OUTPUT_PATH, pagesize=A4)
    page_w, page_h = A4

    # Title page
    c.setFillColor(COLORS["bg"])
    c.rect(0, 0, page_w, page_h, fill=1)

    c.setFillColor(COLORS["cyan"])
    c.setFont("Helvetica-Bold", 28)
    c.drawCentredString(page_w / 2, page_h - 120, "STORYBOARD")

    c.setFillColor(COLORS["white"])
    c.setFont("Helvetica", 18)
    c.drawCentredString(page_w / 2, page_h - 170, "From Secant to Tangent:")
    c.drawCentredString(page_w / 2, page_h - 195, "Understanding Derivatives Visually")

    c.setFillColor(COLORS["muted"])
    c.setFont("Helvetica", 12)
    c.drawCentredString(page_w / 2, page_h - 250, "M3 — Linear Algebra and Calculus")
    c.drawCentredString(page_w / 2, page_h - 268, "Internal Assessment — Animation Video")

    c.setFont("Helvetica", 11)
    c.drawCentredString(page_w / 2, page_h - 320, "Duration: ~5 minutes (300 seconds)")
    c.drawCentredString(page_w / 2, page_h - 338, "Resolution: 1920 × 1080 (16:9)")
    c.drawCentredString(page_w / 2, page_h - 356, "FPS: 30")

    c.setFillColor(COLORS["cyan"])
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(page_w / 2, page_h - 420, "6 Scenes • Mathematical Visualization • SVG Animation")

    c.showPage()

    # Scene pages
    for scene in SCENES:
        c.setFillColor(COLORS["bg"])
        c.rect(0, 0, page_w, page_h, fill=1)

        y = page_h - 50

        # Scene header
        c.setFillColor(COLORS["cyan"])
        c.setFont("Helvetica-Bold", 20)
        c.drawString(30, y, f"SCENE {scene['number']} — {scene['title']}")
        y -= 24

        c.setFillColor(COLORS["muted"])
        c.setFont("Helvetica", 11)
        c.drawString(30, y, f"Timestamp: {scene['time']}  |  Duration: {scene['duration']}")
        y -= 8

        # Divider
        c.setStrokeColor(COLORS["cyan"])
        c.setLineWidth(1)
        c.line(30, y, page_w - 30, y)
        y -= 25

        # Description
        c.setFillColor(COLORS["white"])
        c.setFont("Helvetica-Bold", 12)
        c.drawString(30, y, "DESCRIPTION")
        y -= 16

        c.setFillColor(COLORS["text"])
        c.setFont("Helvetica", 10)
        desc_lines = _wrap_text(scene["description"], 90)
        for line in desc_lines:
            c.drawString(40, y, line)
            y -= 14
        y -= 10

        # Visuals
        c.setFillColor(COLORS["white"])
        c.setFont("Helvetica-Bold", 12)
        c.drawString(30, y, "VISUAL ELEMENTS")
        y -= 16

        c.setFillColor(COLORS["text"])
        c.setFont("Helvetica", 10)
        for item in scene["visuals"]:
            c.drawString(45, y, f"• {item}")
            y -= 14
        y -= 10

        # Narration
        c.setFillColor(COLORS["white"])
        c.setFont("Helvetica-Bold", 12)
        c.drawString(30, y, "NARRATION")
        y -= 16

        c.setFillColor(COLORS["text"])
        c.setFont("Helvetica-Oblique", 10)
        narr_lines = _wrap_text(scene["narration"], 90)
        for line in narr_lines:
            c.drawString(40, y, line)
            y -= 14
        y -= 10

        # Math
        c.setFillColor(COLORS["white"])
        c.setFont("Helvetica-Bold", 12)
        c.drawString(30, y, "MATHEMATICS")
        y -= 16

        c.setFillColor(COLORS["yellow"])
        c.setFont("Courier", 10)
        math_lines = scene["math"].split("\n")
        for line in math_lines:
            c.drawString(40, y, line)
            y -= 14

        c.showPage()

    c.save()
    print(f"✅ Storyboard PDF generated: {OUTPUT_PATH}")


def _wrap_text(text: str, max_chars: int) -> list:
    """Simple word-wrap."""
    words = text.split()
    lines = []
    current = ""
    for word in words:
        if len(current) + len(word) + 1 <= max_chars:
            current = f"{current} {word}" if current else word
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


if __name__ == "__main__":
    create_storyboard_pdf()
