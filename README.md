<div align="center">
  <img src="public/banner.svg" alt="Google Antigravity Angular Clone" width="100%" />
</div>

<br />

<div align="center">

[![Angular](https://img.shields.io/badge/Angular-17-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A pixel-accurate **Angular 17** conversion of the Google Antigravity IDE landing page — originally built in Next.js. Preserves every animation, particle effect, design token, and interaction from the original.

[View Demo](#) · [Original Next.js version](../antigravity-clone/) · [Report Bug](https://github.com/ahmetgkdemr/antigravity-clone-angular/issues)

</div>

---

## Overview

This project is a full conversion of a Next.js + React landing page into **Angular 17** using standalone components, keeping the visual fidelity intact. The design clones Google's "Antigravity" IDE marketing site with its canvas-based particle system, scroll animations, and dark/light section transitions.

## Features

- **Canvas particle field** — Animated colored pill-shaped particles rendered via the Canvas API, converted from React `useEffect` to Angular's `AfterViewInit` lifecycle hook
- **Animated intro screen** — Full-screen dark splash with fade-out dismiss, using Angular component state
- **Sticky glassmorphism header** — Navigation with animated dropdowns and outside-click dismissal via `@HostListener`
- **Floating icon carousel** — Infinite scroll animation (`animate-scroll-x`) using Tailwind CSS keyframes
- **Features, Pricing & Blog sections** — Responsive grid layouts with hover shadow transitions
- **AI prompt box** — Textarea with auto-resize, file upload + image preview dialog, voice recording timer, web search and extended thinking toggles, and Angular `@angular/animations` for file attachment entry/exit
- **Google Sans Flex** typography with `clamp()` fluid font sizing throughout

## Tech Stack

| | |
|---|---|
| **Framework** | [Angular 17](https://angular.io) — standalone components, no NgModules |
| **Language** | [TypeScript 5.4](https://www.typescriptlang.org) |
| **Styling** | [Tailwind CSS 3.4](https://tailwindcss.com) with custom color tokens and keyframes |
| **Animations** | `@angular/animations` + CSS keyframes |
| **Icons** | Inline SVG (converted from `lucide-react`) |
| **Build** | `@angular-devkit/build-angular` (esbuild) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/ahmetgkdemr/antigravity-clone-angular.git
cd antigravity-clone-angular
npm install
```

### Development

```bash
npm start
# → http://localhost:4200
```

### Production build

```bash
npm run build
# Output: dist/antigravity-clone-angular/
```

## Project Structure

```
src/
├── app/
│   ├── app.component.ts          # Root component
│   ├── app.config.ts             # Application config (router, animations)
│   └── components/
│       ├── layout/
│       │   └── header/           # Fixed nav with dropdown menus
│       ├── effects/
│       │   ├── particle-field/   # Canvas-based particle animation
│       │   └── floating-icons/   # Infinite scroll icon carousel
│       ├── sections/
│       │   ├── intro-section/    # Dark splash screen
│       │   ├── hero-section/     # Main hero with CTAs
│       │   ├── description-section/
│       │   ├── features-section/ # 6-feature grid
│       │   ├── pricing-section/  # 3-tier pricing table
│       │   ├── blog-section/     # Blog post cards
│       │   └── prompt-section/   # AI assistant section
│       └── ui/
│           └── ai-prompt-box/    # Full-featured prompt input
├── styles.css                    # Global styles + Tailwind directives
└── index.html
```

## React → Angular Conversion Notes

| React / Next.js | Angular equivalent |
|---|---|
| `useState` | Component class properties |
| `useRef` | `@ViewChild` |
| `useEffect` | `ngAfterViewInit` / `ngOnDestroy` |
| `"use client"` | Removed — all Angular components are client-side |
| `framer-motion` AnimatePresence | `@angular/animations` `trigger()` |
| Radix UI Tooltip | CSS tooltip via `(mouseenter)` / `(mouseleave)` |
| Radix UI Dialog | Custom Angular inline overlay |
| Context API | Component class properties + `@Input` / `@Output` |
| `lucide-react` icons | Inline SVG paths |
| Next.js App Router | Angular Router (single page) |
| `className` | `class` / `[class]` bindings |
| Inline style objects | `[style.property]` bindings |

## License

MIT
