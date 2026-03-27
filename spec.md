# Open When Letters

## Current State
Existing project has backend/frontend scaffolding. This is a new feature build.

## Requested Changes (Diff)

### Add
- Full single-page app with baby pink background + faint Kuromi face pattern overlay
- Section 1: Animated gift box with 'Open Me' tag; click lifts lid, reveals 'OPEN WHEN 💖' text
- Section 2: 10 vertical envelopes with situation labels; click opens a modal with vintage-style letter content
- Kuromi face SVG pattern (tiled, faint, transparent) as background overlay
- Cute illustrated gift box (CSS/SVG animated)
- 10 envelope components with handwritten-style modal letters
- Smooth animations: lid lift, text fade-in, envelope click modal open/close
- Mobile-responsive layout

### Modify
- Replace existing frontend with new Open When app

### Remove
- Previous anniversary/Hello Kitty themed content

## Implementation Plan
1. Create baby pink background with CSS repeating Kuromi SVG pattern overlay
2. Build animated gift box component (lid lifts on click, OPEN WHEN text animates in)
3. Build 10 envelope components arranged vertically with situation text
4. Build modal overlay with vintage paper letter style and handwritten font
5. Wire all 10 letter contents to their respective envelopes
6. Ensure full mobile responsiveness
