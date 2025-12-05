# Style Handoff: Vault UI Design System

## Design Overview

**Finalized Style**: Light Mode + Glass Effect + Wave Animation + Cursor Effects

The Vault UI uses a modern glass-morphism design system with purple and orange brand colors, wave animations, and interactive cursor effects.

---

## Brand Colors

```css
/* Primary Purple (Main CTA, Accents) */
--purple-primary: #573B76
--purple-hover: #6B4A8F

/* Secondary Orange (Alerts, Secondary Actions) */
--orange-primary: #FF8C42
--orange-hover: #FF9D5C

/* Status Colors */
--success: emerald-600
--warning: amber-500
--error: rose-600
--info: blue-600
```

**Usage Guidelines:**
- Purple (#573B76): Primary buttons, active states, focus rings, main accents
- Orange (#FF8C42): Secondary actions, warnings, important alerts
- Always use these exact hex values for brand consistency

---

## Design Tokens

### Border Radius
```css
--radius-card: 1.5rem     /* rounded-2xl for cards */
--radius-button: 0.75rem  /* rounded-xl for buttons */
--radius-input: 0.75rem   /* rounded-xl for inputs */
```

### Shadows
```css
--shadow-card: 0 8px 30px rgba(87, 59, 118, 0.12)
--shadow-button: 0 4px 12px rgba(87, 59, 118, 0.15)
--shadow-modal: 0 20px 60px rgba(87, 59, 118, 0.20)
--shadow-hover: 0 12px 40px rgba(87, 59, 118, 0.18)
```

### Glass Effect
```css
--backdrop-blur: blur(12px) saturate(150%)
--glass-bg-primary: linear-gradient(to bottom right, #FCFBFD/90, #F8F6FA/90)
--glass-border: #D4CDE0
```

### Typography
Typography is handled via `/styles/globals.css`. Do not override font sizes, weights, or line-heights unless specifically requested:
- Headers: Default system styles
- Body text: Default system styles
- Use Tailwind only for colors and other properties

---

## Component Patterns

### 1. Stat Cards
**Visual Style:**
- Glass gradient background: `from-[#FCFBFD] to-[#F8F6FA]`
- Border: `border-gray-200`
- Rounded: `rounded-2xl`
- Shadow: `shadow-[0_8px_30px_rgba(87,59,118,0.12)]`
- Hover: Lift 2px (`whileHover={{ y: -2 }}`)
- Cursor effects: Border glow + gradient following cursor

**Layout:**
- Icon badge with purple/orange background (20% opacity)
- Secondary stat in top-right
- Label text (gray-600)
- Large number display (text-3xl)

### 2. Document Cards
**Visual Style:**
- Glass background with gradient
- Document preview area with hover overlay
- Purple gradient overlay appears on hover: `from-[#573B76]/10 via-[#573B76]/5`
- Info section with metadata
- Status badge (colored based on state)

**Hover Behavior:**
- Shadow increases
- Gradient overlay fades in
- Subtle lift animation

### 3. Buttons

**Primary Button (Purple):**
```tsx
className="bg-[#573B76] hover:bg-[#6B4A8F] text-white rounded-lg px-4 py-2"
```

**Secondary Button (Orange):**
```tsx
className="bg-[#FF8C42] hover:bg-[#FF9D5C] text-white rounded-lg px-4 py-2"
```

**Ghost Button:**
```tsx
className="bg-white text-gray-700 border border-gray-200 hover:border-[#573B76] rounded-lg px-4 py-2"
```

### 4. Status Badges

**Valid/Success:**
```tsx
className="bg-emerald-100 text-emerald-700 border border-emerald-300"
```

**Pending/Warning:**
```tsx
className="bg-amber-100 text-amber-700 border border-amber-300"
```

**Expired/Error:**
```tsx
className="bg-rose-100 text-rose-700 border border-rose-300"
```

**Info/Final:**
```tsx
className="bg-blue-100 text-blue-700 border border-blue-300"
```

### 5. Search Bars

**Large Search (Homepage):**
- Height: `h-14`
- Rounded: `rounded-xl`
- Background: `bg-white`
- Border: `border-gray-200`
- Focus: Purple ring `focus:ring-2 focus:ring-[#573B76]`
- Search button: Purple background in top-right

**Small Search (Vault):**
- Height: `h-9`
- Rounded: `rounded-lg`
- Icon on left
- Same focus behavior

---

## Animation System

### 1. Hover Animations (Motion)
```tsx
// Lift on hover
<motion.div whileHover={{ y: -2 }}>

// Scale on hover
<motion.div whileHover={{ scale: 1.05 }}>

// Click feedback
<motion.button whileTap={{ scale: 0.95 }}>
```

### 2. Cursor Effects
Three types available:

**Border/Stroke Effect:**
- Animated purple-orange gradient border
- Follows cursor position
- 2px thick, high visibility

**Gradient Following:**
- Purple radial gradient follows cursor
- 800px circle radius
- Subtle background glow

**Both Combined:**
- Ultimate effect with both stroke + gradient
- Used on primary interactive elements

```tsx
<CursorEffects enabled={true} effectType="border">
<CursorEffects enabled={true} effectType="gradient">
<CursorEffects enabled={true} effectType="both">
```

### 3. Gradient Hover Overlay
```tsx
<div className="group relative">
  <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  <div className="relative z-10">{content}</div>
</div>
```

### 4. Background Wave Animation
- Smooth wave gradient animation
- Purple and orange color transitions
- Continuous loop
- Low-opacity background layer

---

## Color Usage Guide

### Backgrounds
- **Page background**: `bg-gray-50` or `bg-[#FAF9FB]`
- **Card background**: Glass gradient or `bg-white`
- **Nested elements**: `bg-gray-100`
- **Hover states**: Slight darkening or border color change

### Text
- **Primary text**: `text-gray-900`
- **Secondary text**: `text-gray-600`
- **Muted text**: `text-gray-500`
- **Placeholder**: `text-gray-400`

### Borders
- **Default**: `border-gray-200`
- **Hover**: `border-[#573B76]`
- **Active/Focus**: Purple ring

---

## Spacing & Layout

### Grid System
```tsx
// Cards
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// Page padding
<div className="p-4 md:p-6">

// Section spacing
<div className="space-y-6 md:space-y-8">
```

### Container Widths
- Max width: `max-w-7xl mx-auto`
- Full width sections for dashboard stats
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

---

## Accessibility Requirements

- **Contrast**: WCAG AA compliant (4.5:1 minimum for text)
- **Focus states**: 2px purple ring on all interactive elements
- **Keyboard navigation**: Full keyboard support required
- **ARIA labels**: All buttons and interactive elements
- **Color independence**: Don't rely solely on color for meaning

---

## Responsive Behavior

### Mobile (< 768px)
- Stack cards vertically
- Simplified navigation
- Full-width buttons
- Touch-optimized sizes (44px minimum)

### Tablet (768px - 1023px)
- 2-column card grids
- Sidebars become bottom sheets
- Reduced padding

### Desktop (1024px+)
- 3-column card grids
- Full sidebars visible
- Hover effects enabled
- Cursor animations active

---

## Component Library

Access the full component showcase at:
- Click the green "Components" button in top bar
- Keyboard shortcut: `g + c`
- View all patterns, animations, and interactive examples

---

## Design System Benefits

✅ **Consistency**: Same purple/orange colors throughout
✅ **Modern**: Glass effects and smooth animations
✅ **Professional**: Subtle, polished interactions
✅ **Accessible**: High contrast, keyboard navigation
✅ **Responsive**: Works on all devices
✅ **Performant**: Optimized animations and effects

---

**Version**: 1.0  
**Last Updated**: December 2024  
**Design System**: Light Mode + Glass Effect + Wave Animation + Cursor Effects
