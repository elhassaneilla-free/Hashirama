# Hashirama Sushi Bar - Project Plan

## Goal
Build a premium, animated landing page for "Hashirama Sushi Bar" using Angular Standalone, TailwindCSS, and GSAP. The design mimics the "fish skin" dark blue aesthetic with Japanese red accents.

## Tech Stack
- **Framework**: Angular (Standalone)
- **Styling**: TailwindCSS
- **Animation**: GSAP (GreenSock) + ScrollTrigger
- **Routing**: Angular Router

## Todo List

### 1. Setup & Configuration/ <!-- id: 0 -->
- [ ] Stop running server and install dependencies: `tailwindcss`, `postcss`, `autoprefixer`, `gsap`. <!-- id: 1 -->
- [ ] Initialize TailwindCSS config. <!-- id: 2 -->
- [ ] Configure `tailwind.config.js` (colors: Dark Blue, Japanese Red, Beige; Fonts). <!-- id: 3 -->
- [ ] Configure `styles.css` (@tailwind directives, custom fonts). <!-- id: 4 -->

### 2. Architecture & Components <!-- id: 5 -->
- [ ] Create `pages` and `components` directories. <!-- id: 6 -->
- [ ] Generate Components: `Home`, `About`, `Menu`, `Reviews`, `Contact` (Footer). <!-- id: 7 -->
- [ ] Generate Page: `Reserve` (Route: `/reserve`). <!-- id: 8 -->
- [ ] Configure `app.routes.ts`. <!-- id: 9 -->

### 3. Implementation - Hero Section <!-- id: 10 -->
- [ ] Implement Layout: Large Headline ("Discover the Flavor of Japan"), Sushi/Chopsticks visual. <!-- id: 11 -->
- [ ] Add GSAP Animations: Entrance, Headline Reveal, Floating elements. <!-- id: 12 -->

### 4. Implementation - About Section <!-- id: 13 -->
- [ ] Implement Layout: Story, Philosophy, Fish illustration. <!-- id: 14 -->
- [ ] Add ScrollTrigger Animations. <!-- id: 15 -->

### 5. Implementation - Menu Section <!-- id: 16 -->
- [ ] Implement Grid Layout: Highlighted items. <!-- id: 17 -->
- [ ] Add Hover Micro-interactions & Scroll stagger. <!-- id: 18 -->

### 6. Implementation - Reviews & Footer <!-- id: 19 -->
- [ ] Implement Reviews Layout with Star ratings. <!-- id: 20 -->
- [ ] Implement Footer: Navigation, Socials, Map, Newsletter. <!-- id: 21 -->

### 7. Implementation - Reserve Page <!-- id: 22 -->
- [ ] Implement Form: Name, Phone, Date, Guests. <!-- id: 23 -->
- [ ] Add Modal-style transition animation. <!-- id: 24 -->

### 8. Final Polish <!-- id: 25 -->
- [ ] Verify Responsiveness. <!-- id: 26 -->
- [ ] Verify Animation Cleanup (`ngOnDestroy`). <!-- id: 27 -->
- [ ] Final Review. <!-- id: 28 -->
