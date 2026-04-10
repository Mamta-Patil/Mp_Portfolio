# Frontend Development Guidelines

This document outlines the strict requirements and guidelines for converting design files into fully functional, production-ready frontend code for this project.

## 🎯 Primary Goal
Generate a professional, modern developer portfolio that looks identically matched to the provided design specs or images.

## 🛠️ Technology Stack
- **Framework:** Next.js (App Router)
- **Library:** React (JSX syntax)
- **Styling:** Tailwind CSS
- **Animations:** GSAP or Framer Motion

## 📏 Strict Design Accuracy Rules
1. **Pixel-Perfect Delivery:** The output MUST match the design EXACTLY.
2. **Spacing & Sizing:** Do NOT approximate spacing. Match pixel spacing as closely as possible. Use exact dimensions.
3. **Typography & Colors:** Do NOT change fonts or colors from the provided design.
4. **Layout Elements:** Do NOT simplify UI elements. Preserve the specified layout, spacing, colors, typography, shadows, border radius, and alignments. Use Flexbox/Grid exactly as required.
5. **Ambiguities:** If any part of a design image is unclear, make the closest realistic assumption but do NOT change the design intent.

## 💻 Code Quality & Output Rules
1. **Responsiveness:** Ensure the design is fully responsive across all breakpoints (mobile, tablet, desktop).
2. **Completeness:** Recreate all visible sections (e.g., navbar, hero, about, projects, footer) without omitting details.
3. **Architecture:** Use reusable components and maintain a proper, scalable folder structure. Ensure all components are modularized separately.
4. **Interactivity:** Add smooth animations that exactly match the intended design behavior. Implement appropriate hover effects and state transitions if visible or logically required.
5. **Clean Code:** Optimize for performance, write clean code, and use proper semantic HTML. 
6. **Delivery:** Provide complete working code along with any necessary configuration files (like `tailwind.config.js`).
