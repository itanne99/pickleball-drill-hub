# DrillCourt - Design System

## 1. Visual Theme & Atmosphere

**Design Philosophy:** Linear-inspired ultra-minimal dark UI for a precision practice tool.

- **Atmosphere:** Dark, focused, and distraction-free — built for athletes who want to track drills, not fight the interface
- **Aesthetic:** Clean lines, generous whitespace, subtle borders, and precise typography
- **Mood:** Professional tool, not a game. Think Strava meets Linear
- **Background:** Near-black surfaces with subtle tonal separation
- **Accent:** Electric Blue (#3B82F6) used sparingly for primary actions, active states, and key data points
- **Visual Noise:** Minimized. No gradients, no drop shadows on interactive elements, no decorative elements

---

## 2. Color Palette & Roles

### Primary Colors

| Role | Value | Usage |
|------|-------|-------|
| **Background** | `#0A0A0A` | Main app background |
| **Surface** | `#141414` | Cards, modals, elevated panels |
| **Surface Elevated** | `#1A1A1A` | Hover states, overlays |
| **Border** | `#262626` | Dividers, input borders, card outlines |
| **Border Subtle** | `#1F1F1F` | Secondary dividers, inactive states |

### Accent Colors

| Role | Value | Usage |
|------|-------|-------|
| **Primary** | `#3B82F6` | Primary buttons, active tabs, links, key metrics |
| **Primary Hover** | `#2563EB` | Primary button hover, active states |
| **Primary Subtle** | `rgba(59, 130, 246, 0.1)` | Background tints, selection highlights |
| **Primary Text** | `#60A5FA` | Secondary accent text, icons |

### Semantic Colors

| Role | Value | Usage |
|------|-------|-------|
| **Success** | `#22C55E` | Completed drills, positive metrics |
| **Success Subtle** | `rgba(34, 197, 94, 0.1)` | Success state backgrounds |
| **Warning** | `#F59E0B` | Streak warnings, near-miss goals |
| **Warning Subtle** | `rgba(245, 158, 11, 0.1)` | Warning state backgrounds |
| **Error** | `#EF4444` | Failed actions, invalid inputs |
| **Error Subtle** | `rgba(239, 68, 68, 0.1)` | Error state backgrounds |

### Text Colors

| Role | Value | Usage |
|------|-------|-------|
| **Text Primary** | `#FAFAFA` | Headings, primary content |
| **Text Secondary** | `#A1A1AA` | Subtitles, metadata, placeholders |
| **Text Tertiary** | `#71717A` | Disabled text, timestamps |
| **Text Inverse** | `#0A0A0A` | Text on primary/accent backgrounds |

---

## 3. Typography Rules

### Font Family

- **Primary:** `Inter`, system-ui, sans-serif
- **Monospace:** `JetBrains Mono`, `SF Mono`, monospace (for stats, timers, codes)

### Type Scale

| Level | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| **Display** | 32px | 700 | 1.2 | -0.02em | Hero stats, drill titles |
| **H1** | 24px | 600 | 1.3 | -0.015em | Page headers |
| **H2** | 20px | 600 | 1.35 | -0.01em | Section headers |
| **H3** | 18px | 500 | 1.4 | -0.005em | Card titles, subtitles |
| **Body** | 16px | 400 | 1.5 | 0 | Primary content, descriptions |
| **Body Small** | 14px | 400 | 1.5 | 0 | Secondary text, list items |
| **Caption** | 12px | 400 | 1.4 | 0.02em | Metadata, timestamps, labels |
| **Button** | 14px | 500 | 1.4 | 0.01em | Button labels, CTAs |
| **Stat** | 28px | 700 | 1.1 | -0.02em | Metrics, counters, timers |
| **Code** | 13px | 400 | 1.6 | 0 | Drill codes, IDs |

### Typography Guidelines

- Use **weight** for hierarchy, not just size
- Numbers and stats should use tabular figures when available
- Keep line lengths between 45-75 characters for readability
- Left-align all text; avoid centered body copy

---

## 4. Component Stylings

### Buttons

| Variant | Background | Border | Text | Hover |
|---------|-----------|--------|------|-------|
| **Primary** | `#3B82F6` | None | `#FFFFFF` | `#2563EB` |
| **Secondary** | Transparent | `#262626` | `#FAFAFA` | `#1A1A1A` bg |
| **Ghost** | Transparent | None | `#A1A1AA` | `#FAFAFA` text |
| **Danger** | `rgba(239, 68, 68, 0.1)` | `#EF4444` | `#EF4444` | `rgba(239, 68, 68, 0.2)` bg |

**Button Specifications:**
- Height: `44px` (minimum touch target)
- Padding: `12px 20px`
- Border Radius: `8px`
- Font: `14px / 500`
- Active state: `transform: scale(0.98)`
- Disabled: `opacity: 0.4`, `cursor: not-allowed`

### Cards

- Background: `#141414`
- Border: `1px solid #262626`
- Border Radius: `12px`
- Padding: `16px`
- Hover: Border color `#333333`
- No shadow by default

### Inputs

- Background: `#141414`
- Border: `1px solid #262626`
- Border Radius: `8px`
- Height: `44px`
- Padding: `12px 14px`
- Focus: Border `#3B82F6`, ring `rgba(59, 130, 246, 0.25)`
- Placeholder: `#71717A`
- Error: Border `#EF4444`, ring `rgba(239, 68, 68, 0.25)`

### Badges / Tags

- Background: `rgba(59, 130, 246, 0.1)`
- Border: `1px solid rgba(59, 130, 246, 0.2)`
- Border Radius: `6px`
- Padding: `4px 10px`
- Font: `12px / 500`
- Text: `#60A5FA`

**Semantic Variants:**
- Success: `rgba(34, 197, 94, 0.1)` bg, `#22C55E` text
- Warning: `rgba(245, 158, 11, 0.1)` bg, `#F59E0B` text
- Error: `rgba(239, 68, 68, 0.1)` bg, `#EF4444` text

### Navigation Tabs

- Active: Bottom border `2px solid #3B82F6`, text `#FAFAFA`
- Inactive: Text `#71717A`, no border
- Hover: Text `#A1A1AA`
- Height: `48px`

### Lists

- Item padding: `12px 0`
- Divider: `1px solid #1F1F1F`
- Chevron icon: `#71717A`, `20px`
- Active item: Background `#1A1A1A`

### Modals / Sheets

- Background: `#141414`
- Border: `1px solid #262626`
- Border Radius: `16px` (top corners for bottom sheets)
- Backdrop: `rgba(0, 0, 0, 0.6)`
- Max width: `100%` on mobile, `480px` on desktop

---

## 5. Layout Principles

### Mobile-First

- **Base breakpoint:** 320px minimum width
- **Primary layout:** Single column, full-width cards
- **Thumb Zone:** Primary actions positioned in lower third of screen
- **Safe Areas:** Respect `env(safe-area-inset-*)` for notched devices

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Icon padding, tight gaps |
| `sm` | 8px | Component internal padding |
| `md` | 12px | Standard spacing |
| `lg` | 16px | Section gaps, card padding |
| `xl` | 24px | Page margins, major sections |
| `2xl` | 32px | Feature separation |
| `3xl` | 48px | Page-level spacing |

### Grid System

- Columns: `1` (mobile), `2` (tablet ≥640px), `3` (desktop ≥1024px)
- Gutter: `16px`
- Margin: `16px` (mobile), `24px` (tablet+), `32px` (desktop)

### Content Hierarchy

1. Page header (title + primary action)
2. Key metric / stat (if applicable)
3. Primary content area
4. Secondary content
5. Bottom navigation / CTA bar

---

## 6. Depth & Elevation

### Surface Levels

| Level | Background | Border | Shadow |
|-------|-----------|--------|--------|
| **Base** | `#0A0A0A` | None | None |
| **Surface** | `#141414` | `1px solid #262626` | None |
| **Elevated** | `#1A1A1A` | `1px solid #333333` | `0 4px 12px rgba(0,0,0,0.4)` |
| **Overlay** | `#1A1A1A` | `1px solid #333333` | `0 8px 24px rgba(0,0,0,0.6)` |
| **Modal** | `#141414` | `1px solid #262626` | `0 12px 48px rgba(0,0,0,0.8)` |

### Elevation Guidelines

- Use **borders** over shadows for depth in dark mode
- Shadows are reserved for floating elements (modals, dropdowns, toasts)
- Cards and panels use border color changes on hover, not shadows
- Active/pressed states use slight background darkening

---

## 7. Do's and Don'ts

### ✅ Do

- Use Electric Blue (`#3B82F6`) only for primary actions and active states
- Maintain minimum `44px` touch targets for all interactive elements
- Use semantic colors consistently (green = success, red = error)
- Keep cards to one primary action each
- Provide clear visual feedback on all interactions
- Use monospace font for stats, timers, and drill codes
- Maintain generous whitespace between sections
- Use `16px` as the default gap between cards

### ❌ Don't

- Don't use gradients or decorative backgrounds
- Don't add shadows to cards or buttons
- Don't use more than 3 colors per screen (background + accent + semantic)
- Don't center body text or descriptions
- Don't use icon-only buttons without labels (accessibility)
- Don't stack more than 2 action buttons horizontally
- Don't use pure white (`#FFFFFF`) for text — use `#FAFAFA`
- Don't use borders thicker than `1px` except for active states
- Don't add animations longer than `200ms`
- Don't use rounded corners larger than `16px`

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Target |
|------|-------|--------|
| `mobile` | `< 640px` | Primary target |
| `tablet` | `640px - 1023px` | iPad, landscape phones |
| `desktop` | `≥ 1024px` | Web dashboard |

### Mobile (`< 640px`)

- Single column layout
- Full-width cards with `16px` horizontal margin
- Bottom navigation bar (fixed)
- Bottom sheet modals (slide up from bottom)
- Stacked action buttons
- Font sizes as defined in type scale

### Tablet (`640px - 1023px`)

- Two-column grid for card lists
- Side navigation drawer (collapsible)
- Centered modal dialogs
- Inline action buttons
- Slightly increased padding (`20px` margins)

### Desktop (`≥ 1024px`)

- Three-column grid for card lists
- Fixed sidebar navigation
- Centered content with max-width `1200px`
- Hover states fully enabled
- Keyboard shortcuts visible in UI

### Touch vs Cursor

| Interaction | Touch | Cursor |
|-------------|-------|--------|
| Active state | `:active` (immediate) | `:hover` + `:active` |
| Feedback | Haptic (if available) | Visual + sound |
| Target size | `44px` minimum | `32px` acceptable |
| Swipe | Enabled for lists | Disabled |

---

## 9. Agent Prompt Guide

### Quick Reference for AI Agents

When generating UI components for DrillCourt, use these patterns:

#### Component Generation Prompt

```
Create a [component] for DrillCourt following these rules:
- Dark theme: background #0A0A0A, surfaces #141414
- Accent: Electric Blue #3B82F6
- Border: #262626, 1px
- Font: Inter, 16px body, 14px buttons
- Touch targets: 44px minimum
- Border radius: 8px buttons, 12px cards
- No shadows on cards, no gradients
- Mobile-first, single column
```

#### Page Generation Prompt

```
Design a [page name] page for DrillCourt:
- Header: H1 (24px/600) + primary action button
- Content: Cards (#141414, border #262626, 12px radius)
- Spacing: 16px between cards, 24px sections
- Primary CTA: Electric Blue (#3B82F6), 44px height
- Stats: 28px/700, monospace for numbers
- Metadata: 12px, color #71717A
```

#### State Variations

| State | Pattern |
|-------|---------|
| **Loading** | Skeleton cards with `#1A1A1A` background, no spinner |
| **Empty** | Icon (48px, `#71717A`) + description + CTA |
| **Error** | Red border + error message + retry action |
| **Success** | Green check + confirmation message |
| **Disabled** | `opacity: 0.4`, `cursor: not-allowed` |

#### Icon Guidelines

- Style: Outline / stroke-based
- Stroke width: `1.5px`
- Size: `20px` (inline), `24px` (standalone), `32px` (empty states)
- Color: `#A1A1AA` (default), `#3B82F6` (active), `#71717A` (disabled)

#### Animation Guidelines

- Duration: `150ms` (micro), `200ms` (standard)
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out)
- Properties: `opacity`, `transform` only (GPU-accelerated)
- No layout-triggering animations

---

*Last updated: 2026-06-02*
*Design system version: 1.0.0*
