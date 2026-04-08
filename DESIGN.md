# Design Brief

## Direction
Modern Urban Music Social — a vibrant, dark-mode social platform for music playlists with warm engagement energy.

## Tone
High-energy yet refined. Music-first culture with premium social interactions; no generic tech blue.

## Differentiation
Warm coral/orange accent palette for engagement (like, follow, share) paired with teal primary for navigation; gradient overlays on playlist cards; medium-rounded surfaces for approachable social experience.

## Color Palette

| Token      | OKLCH            | Role                             |
| ---------- | ---------------- | -------------------------------- |
| background | 0.145 0.014 260  | Dark charcoal base (dark mode)   |
| foreground | 0.95 0.01 260    | Light text on dark               |
| card       | 0.18 0.014 260   | Playlist/content card surface    |
| primary    | 0.75 0.15 190    | Teal navigation & links          |
| accent     | 0.75 0.18 25     | Warm coral/orange engagement CTA |
| muted      | 0.22 0.02 260    | Secondary surfaces & disabled    |
| destructive| 0.55 0.2 25      | Delete & negative actions        |

## Typography

- Display: Space Grotesk — bold headlines, strong visual hierarchy, modern social energy
- Body: Bricolage Grotesque — warm, approachable text; playlists names, descriptions, comments
- Scale: hero `text-5xl font-bold tracking-tight`, h2 `text-3xl font-bold tracking-tight`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Subtle layered shadows with dark mode refinement. Cards elevate via `shadow-card` (soft, 2px/8px), interactive elements via `shadow-elevated` (prominent, 8px/24px) on hover.

## Structural Zones

| Zone    | Background             | Border                | Notes                           |
| ------- | ---------------------- | --------------------- | ------------------------------- |
| Header  | `bg-card` + `border-b` | `border-border`       | Search bar, user profile        |
| Sidebar | `bg-card`              | `border-r`            | Navigation: Home, Trending, etc |
| Content | `bg-background`        | —                     | Alternating card rows           |
| Cards   | `bg-card` + gradient   | subtle rounded        | Playlist with image overlay     |
| Footer  | `bg-muted/20`          | `border-t`            | Light muted background          |

## Spacing & Rhythm

Balanced 16px/24px section gaps. Content groups (playlist rows) spaced 12px apart. Micro-spacing: 8px button padding, 4px label gaps. Spacious layout for mobile-first design with medium density on desktop.

## Component Patterns

- Buttons: medium radius (8px), warm accent background with hover shadow elevation, active state via darker chroma
- Cards: rounded-lg (12px), `shadow-card` with subtle border, gradient overlay on hover
- Badges: rounded-full, muted background with foreground text, small 6px padding
- Icons: 20px–24px size, accent color for interactive, foreground for neutral

## Motion

- Entrance: fade-in 0.4s ease-out for cards and modals
- Hover: shadow-elevated + scale-105 on cards; color brighten on buttons
- Decorative: pulse-gentle (3s) on notification badges; smooth transitions on all interactive elements

## Constraints

- Always use OKLCH token colors, never raw hex or named colors
- Warm accent reserved for engagement CTAs (like, follow, share); primary (teal) for navigation and links
- No full-page gradients; use gradient-accent utility for accent-colored elements only
- Dark mode only — light mode removed for brand consistency

## Signature Detail

Warm coral accent contrasting with dark mode teal navigation creates emotional warmth in a high-tech interface; gradient overlays on playlist cards make music visual without being photographic.
