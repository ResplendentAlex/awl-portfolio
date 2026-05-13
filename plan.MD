# 🏰 Hybrid Retro Dungeon: Portfolio Development Plan

This document outlines the architecture and development phases for building a "Hybrid" portfolio using Next.js. It combines a highly accessible, minimalist web interface (for immediate readability) with an interactive 16-bit dungeon-crawler experience. 

---

## 1. System Architecture & Tech Stack

* **Framework:** Next.js (App Router).
* **Styling:** Tailwind CSS (for the minimalist UI) + custom CSS variables for pixel-art scaling (`image-rendering: pixelated`).
* **State Management:** Zustand or React Context to manage:
  * `viewMode`: 'interactive' | 'minimalist'
  * `activeModal`: null | 'about' | 'skills' | 'projects'
  * `playerCoords`: { x, y }
* **Animations:** Framer Motion for smooth modal popups and transitions between the minimalist and interactive views.

---

## 2. The Dual-Mode Layout Strategy

The application will feature a master layout that supports two viewing experiences, ensuring recruiters can always access your information instantly.

### Component A: The Always-Visible HUD (Sidebar)
A clean, fixed sidebar on the left side of the screen (approx. 25% width on desktop, bottom bar on mobile).
* **Profile Header:** Displays "Alexander William Lim", 6th-Semester Computer Science Student & Teaching Assistant.
* **Quick Links:** GitHub, LinkedIn, Email.
* **Navigation:** Standard buttons ("About", "Skills", "Projects", "Research"). Clicking these opens the corresponding clean UI modal, regardless of where the player is in the dungeon.
* **The View Toggle:** A prominent button to switch between "Play the Dungeon" and "Simple View".

### Component B: The Canvas Area (75% width)
This area swaps based on the `viewMode` state.
* **Interactive Mode:** Renders the CSS Grid dungeon. The player moves with arrow keys to interact with objects.
* **Minimalist Mode:** Hides the dungeon and renders standard, scrolling web sections containing the same data found in the modals.

---

## 3. Content Mapping (Clean Modals & Sections)

When a user interacts with the dungeon OR clicks a sidebar link, the resulting data should be presented using modern, standard typography (no pixel fonts for massive blocks of text).

* **About Me:** A professional summary of your background, your work as an Asdos at Fasilkom UI, and your focus on maintainable architecture and AI.
* **Inventory (Tech Stack):** 
  * *Software Engineering:* React, GitLab CI/CD, SonarQube, Linear.
  * *Cybersecurity:* OWASP ZAP, Metasploit, DAST, CSP Remediation.
  * *AI & Simulation:* Python, Proximal Policy Optimization (PPO), Bayesian Optimization.
  * *Game Dev:* Godot Engine, Pixel Art Design.
* **Quest Log (Projects & Research):**
  * *Research Paper:* PFAS degradation system using adaptive Digital Twins and Reinforcement Learning.
  * *Game Release:* "Dungeon Master" simulation game on itch.io.
  * *Product Pitch:* Non-invasive neuroassistive medical device architecture and B2B business strategy.

---

## 4. IDE Agent Prompts

Copy and paste these prompts sequentially into your local IDE agent to build the hybrid layout.

**Prompt 1: Global State & Master Layout**
> "Initialize a Next.js App Router project with Tailwind CSS. Create a Zustand store (or React Context) with a `viewMode` state ('interactive' or 'minimalist') and an `activeSection` state (null, 'about', 'skills', 'projects'). Create a master layout with a fixed left sidebar (25% width) containing a name, title, social links, and navigation buttons that update the `activeSection` state. Include a toggle button in the sidebar to switch the `viewMode`."

**Prompt 2: Minimalist View Implementation**
> "Create a `MinimalistView` component that occupies the remaining 75% of the screen. When `viewMode` is 'minimalist', this component should render a clean, vertically scrolling layout with sections for About, Skills, and Projects using standard Tailwind typography (e.g., inter or roboto fonts, clean headings, readable line heights)."

**Prompt 3: The Interactive Grid (Dungeon Mode)**
> "Create a `DungeonView` component that renders when `viewMode` is 'interactive'. Use CSS Grid to build a 20x20 tile map. Implement player movement using arrow keys and React state for `(x, y)` coordinates. Ensure collision detection against an array of 'wall' coordinates. Add specific 'interactable' coordinates that, when adjacent and the 'E' key is pressed, update the global `activeSection` state to open a specific modal."

**Prompt 4: The Clean UI Modals**
> "Implement a global `ModalOverlay` component that listens to the `activeSection` state. If `activeSection` is not null, render a centered modal with a semi-transparent backdrop using Framer Motion. The modal content must use clean, modern web design (not retro styling) so the text is highly readable for recruiters. Include a close button that resets `activeSection` to null."