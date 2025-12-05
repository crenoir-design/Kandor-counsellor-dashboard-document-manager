# Developer Handoff: Vault UI System

## Technical Overview

This document provides complete technical guidance for integrating the Vault UI system into your existing Kandor counselor dashboard.

**Tech Stack**: React + TypeScript + Tailwind CSS v4.0 + Motion (Framer Motion)

---

## Quick Start

### 1. Install Dependencies

```bash
npm install motion/react lucide-react tailwindcss
npm install sonner@2.0.3
npm install re-resizable
```

### 2. Copy Required Files

**Core System Files:**
```
/components/
  ├── StyleProvider.tsx              # Theme context provider
  ├── BackgroundProvider.tsx         # Background animation state
  ├── BackgroundRenderer.tsx         # Renders wave animation
  ├── CursorEffectsProvider.tsx      # Cursor animation state
  ├── CursorEffects.tsx              # Cursor effect component
  └── ui/                            # Shadcn UI components
      ├── button.tsx
      ├── input.tsx
      ├── badge.tsx
      ├── dialog.tsx
      └── ... (copy all needed)

/config/
  └── styleThemes.ts                 # Theme configuration

/types/
  ├── styles.ts                      # Style type definitions
  └── index.ts                       # App type definitions

/styles/
  └── globals.css                    # Global styles & typography

/data/
  └── mockData.ts                    # Sample data (optional)
```

**Feature Components** (copy as needed):
```
/components/
  ├── VaultHome.tsx                  # Main dashboard
  ├── StudentDocumentOverview.tsx    # Student detail view
  ├── ComponentLibrary.tsx           # Component showcase
  ├── DashboardStats.tsx             # Stats cards
  ├── RecentUploadsSection.tsx       # Recent uploads widget
  ├── StudentList.tsx                # Student list view
  ├── DocumentViewer.tsx             # Document preview
  ├── ApprovalCelebration.tsx        # Approval animation
  ├── RejectionModal.tsx             # Rejection dialog
  └── ... (copy components you need)
```

### 3. App Setup

Wrap your application with providers in this order:

```tsx
import { BackgroundProvider } from './components/BackgroundProvider';
import { StyleProvider } from './components/StyleProvider';
import { CursorEffectsProvider } from './components/CursorEffectsProvider';
import BackgroundRenderer from './components/BackgroundRenderer';

export default function App() {
  return (
    <BackgroundProvider>
      <StyleProvider>
        <CursorEffectsProvider>
          <div className="min-h-screen relative">
            {/* Background wave animation */}
            <BackgroundRenderer />
            
            {/* App content */}
            <div className="min-h-screen relative z-10">
              <YourApp />
            </div>
          </div>
        </CursorEffectsProvider>
      </StyleProvider>
    </BackgroundProvider>
  );
}
```

---

## Style System Usage

### Using the Style Hook

Import and use in any component:

```tsx
import { useStyle } from './components/StyleProvider';

function MyComponent() {
  const style = useStyle();
  
  return (
    <div 
      className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card}`}
      style={{ backdropFilter: style.backdropBlur }}
    >
      <h1 className={style.textPrimary}>Title</h1>
      <p className={style.textSecondary}>Description</p>
      
      <button className={`${style.accentPurple} ${style.accentText} px-4 py-2 rounded-lg`}>
        Primary Action
      </button>
    </div>
  );
}
```

### Available Style Properties

```typescript
interface StyleTheme {
  // Backgrounds
  bgPrimary: string;       // Page background
  bgSecondary: string;     // Card/panel background
  bgTertiary: string;      // Nested elements
  bgHover: string;         // Hover state background
  
  // Borders
  borderDefault: string;   // Default border color
  borderHover: string;     // Hover border color
  borderRadius: {
    card: string;          // rounded-2xl
    button: string;        // rounded-xl
    input: string;         // rounded-xl
  };
  
  // Text
  textPrimary: string;     // Main text (gray-900)
  textSecondary: string;   // Labels (gray-600)
  textMuted: string;       // Placeholder (gray-500)
  
  // Brand Colors
  accentPurple: string;         // bg-[#573B76]
  accentPurpleHover: string;    // bg-[#6B4A8F]
  accentOrange: string;         // bg-[#FF8C42]
  accentOrangeHover: string;    // bg-[#FF9D5C]
  accentText: string;           // text-white
  
  // Status Colors
  statusSuccess: string;        // bg-emerald-600
  statusSuccessText: string;    // text-emerald-700
  statusWarning: string;        // bg-amber-500
  statusWarningText: string;    // text-amber-700
  statusError: string;          // bg-rose-600
  statusErrorText: string;      // text-rose-700
  statusInfo: string;           // bg-blue-600
  statusInfoText: string;       // text-blue-700
  
  // Effects
  shadow: {
    card: string;          // Card shadow
    button: string;        // Button shadow
    modal: string;         // Modal shadow
    hover: string;         // Hover shadow
  };
  backdropBlur: string;    // blur(12px) saturate(150%)
  gradient?: string;       // Optional gradient
  glow?: string;          // Optional glow effect
}
```

---

## Component Code Examples

### 1. Stat Card with Cursor Effects

```tsx
import { motion } from 'motion/react';
import { CursorEffects } from './components/CursorEffects';
import { useStyle } from './components/StyleProvider';
import { Users } from 'lucide-react';

function StatCard() {
  const style = useStyle();
  
  return (
    <CursorEffects enabled={true} effectType="both">
      <motion.div
        whileHover={{ y: -2 }}
        className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card} ${style.shadow.hover} transition-all cursor-pointer`}
        style={{ backdropFilter: style.backdropBlur }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 ${style.borderRadius.button} bg-[#573B76]/20`}>
            <Users className="w-5 h-5 text-[#573B76]" />
          </div>
          <span className={`text-xs ${style.textSecondary}`}>+12 this month</span>
        </div>
        <p className={`${style.textSecondary} text-sm mb-1`}>Total Students</p>
        <p className={`${style.textPrimary} text-3xl`}>156</p>
      </motion.div>
    </CursorEffects>
  );
}
```

### 2. Search Bar

```tsx
import { Search } from 'lucide-react';
import { Input } from './components/ui/input';

function SearchBar() {
  return (
    <div className="relative flex items-center bg-white border border-gray-200 rounded-xl h-14 hover:border-[#573B76] transition-all">
      <Search className="absolute left-5 w-5 h-5 text-gray-400" />
      <Input 
        className="pl-14 pr-16 bg-transparent border-0 h-full rounded-xl focus:outline-none focus:ring-2 focus:ring-[#573B76]"
        placeholder="Search students..." 
      />
      <button className="absolute right-2 w-10 h-10 bg-[#573B76] hover:bg-[#6B4A8F] rounded-lg flex items-center justify-center transition-colors">
        <Search className="w-5 h-5 text-white" />
      </button>
    </div>
  );
}
```

### 3. Status Badge

```tsx
import { Badge } from './components/ui/badge';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

function StatusBadge({ status }: { status: 'valid' | 'pending' | 'expired' }) {
  const variants = {
    valid: {
      className: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      icon: CheckCircle,
      label: 'Valid'
    },
    pending: {
      className: 'bg-amber-100 text-amber-700 border border-amber-300',
      icon: Clock,
      label: 'Pending'
    },
    expired: {
      className: 'bg-rose-100 text-rose-700 border border-rose-300',
      icon: AlertCircle,
      label: 'Expired'
    }
  };
  
  const { className, icon: Icon, label } = variants[status];
  
  return (
    <Badge className={className}>
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </Badge>
  );
}
```

### 4. Document Card with Hover Overlay

```tsx
import { FileText, Clock } from 'lucide-react';
import { Badge } from './components/ui/badge';

function DocumentCard({ document }) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50/50 rounded-2xl border border-gray-200 overflow-hidden transition-all duration-200 group cursor-pointer hover:shadow-[0_12px_40px_rgba(87,59,118,0.18)]">
      {/* Preview */}
      <div className="relative h-32 bg-white flex items-center justify-center border-b border-gray-200">
        <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <FileText className="w-12 h-12 text-purple-500/40 relative z-10" />
      </div>
      
      {/* Info */}
      <div className="p-4">
        <h5 className="text-sm text-gray-900 mb-2">{document.name}</h5>
        <div className="flex items-center gap-2 text-xs mb-3">
          <Clock className="w-3 h-3 text-gray-600" />
          <span className="text-gray-600">{document.date}</span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-600">{document.size}</span>
        </div>
        <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300">
          Valid
        </Badge>
      </div>
    </div>
  );
}
```

---

## Cursor Effects Integration

### Basic Usage

```tsx
import { CursorEffects } from './components/CursorEffects';

// Border effect only (animated stroke)
<CursorEffects enabled={true} effectType="border">
  <div>Content</div>
</CursorEffects>

// Gradient effect only (following glow)
<CursorEffects enabled={true} effectType="gradient">
  <div>Content</div>
</CursorEffects>

// Both effects combined
<CursorEffects enabled={true} effectType="both">
  <div>Content</div>
</CursorEffects>

// Disabled (pass-through)
<CursorEffects enabled={false}>
  <div>Content</div>
</CursorEffects>
```

### How It Works

The `CursorEffects` component:
1. Tracks mouse position relative to the element
2. Applies a radial gradient that follows the cursor
3. Optionally applies an animated border stroke
4. Uses CSS masks for the border effect
5. Smooth transitions for natural feel

---

## Animation System

### Motion Animations

```tsx
import { motion } from 'motion/react';

// Hover lift
<motion.div whileHover={{ y: -4 }}>
  Lifts up 4px on hover
</motion.div>

// Scale animation
<motion.div whileHover={{ scale: 1.05 }}>
  Scales to 105% on hover
</motion.div>

// Click feedback
<motion.button whileTap={{ scale: 0.95 }}>
  Shrinks slightly on click
</motion.button>

// Combined animations
<motion.div
  whileHover={{ y: -2, scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  transition={{ duration: 0.2 }}
>
  Multiple effects
</motion.div>
```

### Gradient Overlay Pattern

```tsx
<div className="group relative">
  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  
  {/* Content */}
  <div className="relative z-10">
    Your content here
  </div>
</div>
```

---

## Keyboard Shortcuts

Built-in keyboard shortcuts:

```tsx
- `g + h`: Navigate to home
- `g + c`: Open component library
- `Escape`: Go back / close modals
- `Cmd/Ctrl + K`: Open command palette (if implemented)
```

To add keyboard shortcuts to your components:

```tsx
import { useEffect } from 'react';

function useKeyboardShortcut(key: string, callback: () => void) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === key && !e.ctrlKey && !e.metaKey) {
        callback();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [key, callback]);
}
```

---

## Accessibility Implementation

### Focus Management

```tsx
// Purple focus ring on all interactive elements
className="focus:outline-none focus:ring-2 focus:ring-[#573B76] focus:ring-offset-2"

// For dark backgrounds
className="focus:ring-offset-gray-900"
```

### ARIA Labels

```tsx
// Buttons
<button aria-label="Open student vault">
  <FolderOpen className="w-5 h-5" />
</button>

// Inputs
<input
  type="search"
  aria-label="Search students"
  placeholder="Search..."
/>

// Status indicators
<div role="status" aria-live="polite">
  3 documents selected
</div>
```

### Keyboard Navigation

All interactive elements must be:
- Focusable (native elements or `tabIndex={0}`)
- Have visible focus states
- Support Enter/Space for activation
- Support Escape to close/cancel

---

## Performance Optimization

### Code Splitting

```tsx
import { lazy, Suspense } from 'react';

const DocumentViewer = lazy(() => import('./components/DocumentViewer'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DocumentViewer />
    </Suspense>
  );
}
```

### Image Optimization

```tsx
// Lazy load images
<img
  src={document.thumbnail}
  loading="lazy"
  alt={document.name}
/>

// Use appropriate sizes
<img
  src={thumbnail}  // Low-res for lists
  onClick={() => showPreview(fullRes)}  // High-res for preview
/>
```

### Animation Performance

```tsx
// Use transform instead of top/left
whileHover={{ y: -4 }}  // ✅ GPU-accelerated
whileHover={{ marginTop: -4 }}  // ❌ Forces reflow

// Respect reduced motion
<motion.div
  whileHover={{ y: -2 }}
  transition={{ duration: 0.2 }}
  // Automatically disabled if user prefers reduced motion
/>
```

---

## Integration Checklist

- [ ] Install all dependencies
- [ ] Copy core system files
- [ ] Copy UI components needed
- [ ] Wrap app with providers (correct order)
- [ ] Update imports to match your file structure
- [ ] Test style system in different components
- [ ] Verify cursor effects work
- [ ] Test wave background animation
- [ ] Check responsive behavior
- [ ] Verify keyboard navigation
- [ ] Test accessibility with screen reader
- [ ] Optimize bundle size
- [ ] Test performance on slower devices

---

## Simplifying for Production

The system includes flexibility for different styles. To lock in the finalized design:

### 1. Lock Style Defaults

In `/components/StyleProvider.tsx`:

```tsx
// Set defaults and remove state if you don't want users to switch
const [mode] = useState<ColorMode>('light');  // Always light
const [effect] = useState<EffectStyle>('glass');  // Always glass
```

### 2. Remove Unused Code

If you're only using the finalized style:
- Remove other theme generators from `/config/styleThemes.ts`
- Keep only `light + glass` combination
- Remove `StyleToggle` component if users don't need to switch
- Remove `UnifiedControlBar` if not needed

### 3. Lock Background & Cursor

In respective providers:

```tsx
// BackgroundProvider.tsx
const [backgroundStyle] = useState<BackgroundStyle>('wave-gradient');

// CursorEffectsProvider.tsx  
const [effectType] = useState<CursorEffectType>('both');
```

---

## Common Patterns Reference

### Glass Container
```tsx
<div 
  className="bg-gradient-to-br from-[#FCFBFD]/90 to-[#F8F6FA]/90 rounded-2xl border border-[#D4CDE0] shadow-[0_8px_30px_rgba(87,59,118,0.12)] p-6"
  style={{ backdropFilter: 'blur(12px) saturate(150%)' }}
>
  Content
</div>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### Color Consistency
```tsx
// Always use exact brand colors
bg-[#573B76]  // Purple (not purple-600)
bg-[#FF8C42]  // Orange (not orange-500)

// Use Tailwind for status colors
bg-emerald-600  // Success
bg-amber-500    // Warning
bg-rose-600     // Error
bg-blue-600     // Info
```

---

## File Structure

```
/
├── App.tsx                          # Main entry point
├── components/
│   ├── StyleProvider.tsx            # Style system context
│   ├── BackgroundProvider.tsx       # Background state
│   ├── BackgroundRenderer.tsx       # Wave animation
│   ├── CursorEffectsProvider.tsx    # Cursor effects state
│   ├── CursorEffects.tsx            # Cursor effects component
│   ├── VaultHome.tsx                # Dashboard home
│   ├── StudentDocumentOverview.tsx  # Student detail page
│   ├── ComponentLibrary.tsx         # Component showcase
│   └── ui/                          # Shadcn components
├── config/
│   └── styleThemes.ts               # Theme configuration
├── types/
│   ├── styles.ts                    # Style types
│   └── index.ts                     # App types
├── data/
│   └── mockData.ts                  # Sample data
└── styles/
    └── globals.css                  # Global styles
```

---

## Support & Resources

**Component Library**: Click "Components" button or press `g + c`  
**This Documentation**: Complete integration guide  
**Code Examples**: Check `/components/` for working implementations  

---

**Version**: 1.0  
**Last Updated**: December 2024  
**Tech Stack**: React + TypeScript + Tailwind v4.0 + Motion
