# Responsive device support update

## Goal
Improve usability across narrow phones, larger phones, tablets, laptops, and desktop displays while retaining the existing visual design and motion effects.

## Responsive changes
- Navigation now uses the compact menu below the extra-large desktop breakpoint, avoiding cramped desktop links and logo collisions on tablets and smaller laptops.
- Hero typography uses fluid sizing; buttons stack at phone widths and return to a horizontal row at larger widths.
- Rocket showcase uses a single-column flow on phones, a two-column feature-card layout on tablets, and the original three-column/pinned presentation on wide desktop screens.
- The existing rocket pin behavior is now limited to wide desktop screens (1280px and above); smaller devices use normal document flow to avoid pinned-content crowding.
- Footer spacing and link wrapping are improved for narrow screens.
- Added general overflow safeguards and a short landscape-phone layout adjustment.

## Motion/UI preservation
No animation keyframes, GSAP tween values, ScrollTrigger reveal timings, Lenis settings, colors, images, content, or section order were changed. The only animation-related adjustment is the breakpoint at which the existing rocket pin is enabled.

## Files modified
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/components/sections/RocketScrollShowcase.tsx`
- `src/app/globals.css`

## Verification
Static source inspection completed. A real device/browser matrix and production build were not run here. Please test at minimum:
- 320px and 360px phone widths
- 390px phone width
- 768px tablet portrait
- 1024px tablet landscape / small laptop
- 1280px and 1440px desktop
- phone landscape with a short viewport
