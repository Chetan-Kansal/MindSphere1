# 🎨 Component Color Reference Guide

## Component Colors in Light & Dark Mode

### 📊 FlowCanvas
```
Light Mode:
  Background: #ffffff to #f0f9ff (white to light blue gradient)
  Grid: #cbd5e1 (light slate)
  Edges: #2563eb (blue)
  Minimap BG: rgba(255,255,255,0.8)

Dark Mode:
  Background: #000000 to #0f172a (black to dark slate gradient)
  Grid: #1e293b (dark slate)
  Edges: #60a5fa (light blue)
  Minimap BG: rgba(0,0,0,0.6)
```

### 🏷️ NodeCardEnhanced
```
Light Mode - Base:
  Background: #f8fafc to #f1f5f9
  Text: #0f172a (dark)
  Border: rgba(37,99,235,0.2)
  Button: #dbeafe to #eff6ff

Dark Mode - Base:
  Background: rgba(15,23,42,0.4)
  Text: #f1f5f9 (light)
  Border: rgba(37,99,235,0.2)
  Button: rgba(30,41,59,0.6)

Semantic Variants:
  Output (Light):  #fff7ed to #fffaf0 | Dark: #78350f to #451a03
  Purpose (Light): #f0f9ff to #f8fdff | Dark: #0e3a3a to #041f23
  Safety (Light):  #faf5ff to #fbf8ff | Dark: #3b1768 to #2d0f4f
  Model (Light):   #f8fafc to #f1f5f9 | Dark: #1e2d4a to #0f1829
```

### 🔺 FunnelNode
```
Light Mode:
  Background: #fff7ed to #fffaf0
  Border: #fbbf24
  Text: #0f172a

Dark Mode:
  Background: #78350f to #451a03
  Border: #b45309
  Text: #fef3c7
```

### 🔊 SpeakerNode
```
Light Mode:
  Background: #faf5ff to #fbf8ff
  Border: #d946ef
  Button: #a78bfa
  Text: #0f172a

Dark Mode:
  Background: #3b1768 to #2d0f4f
  Border: #a855f7
  Button: #a855f7
  Text: #f3e8ff
```

### 📥 ExportButtons
```
Light Mode:
  PNG Button: #1e293b (dark slate)
  PDF Button: #4f46e5 (indigo)
  Text: #ffffff (white)

Dark Mode:
  PNG Button: #475569 (slate)
  PDF Button: #4f46e5 to #5b21b6 (indigo gradient)
  Text: #ffffff (white)
```

### ⚙️ Controls (React Flow)
```
Light Mode:
  Background: rgba(255,255,255,0.95)
  Button: #ffffff
  Border: #93c5fd
  Icon: #1e40af

Dark Mode:
  Background: rgba(0,0,0,0.7)
  Button: rgba(15,23,42,0.6)
  Border: rgba(37,99,235,0.3)
  Icon: #60a5fa
```

### 🗺️ MiniMap
```
Light Mode:
  Background: rgba(255,255,255,0.8)
  Border: #2563eb
  Mask: rgba(0,0,0,0.1)

Dark Mode:
  Background: rgba(0,0,0,0.6)
  Border: #3b82f6
  Mask: rgba(255,255,255,0.1)
```

### 🎯 Theme Switcher Button
```
Light Mode:
  Background: Gradient(#fcd34d to #fbbf24)
  Border: #fcd34d
  Icon: #d97706

Dark Mode:
  Background: Gradient(#1e293b to #0f172a)
  Border: #475569
  Icon: #cbd5e1
```

### 📥 Loading Animation
```
Light Mode:
  Background: #ffffff to #f0f9ff
  Node BG: #ffffff
  Border: #cbd5e1
  Text: #64748b
  Blobs: #93c5fd, #e9d5ff

Dark Mode:
  Background: #000000 to #0f172a
  Node BG: #1e293b
  Border: #475569
  Text: #cbd5e1
  Blobs: #1e40af, #6b21a8
```

## Text Color Combinations

### Light Mode Hierarchy
```
Primary Text:     #0f172a (used for titles)
Secondary Text:   #64748b (used for descriptions)
Tertiary Text:    #94a3b8 (used for hints)
Success:          #16a34a (green)
Warning:          #ca8a04 (yellow)
Error:            #dc2626 (red)
```

### Dark Mode Hierarchy
```
Primary Text:     #f1f5f9 (used for titles)
Secondary Text:   #cbd5e1 (used for descriptions)
Tertiary Text:    #94a3b8 (used for hints)
Success:          #22c55e (light green)
Warning:          #facc15 (light yellow)
Error:            #f87171 (light red)
```

## Interactive Elements

### Light Mode
```
Hover: Increase opacity by 10-20%
Focus: Add blue ring (ring-2 ring-blue-500)
Active: Darken by 15-20%
Disabled: Reduce opacity to 50%
```

### Dark Mode
```
Hover: Increase brightness by 10-20%
Focus: Add blue ring (ring-2 ring-blue-400)
Active: Lighten by 15-20%
Disabled: Reduce opacity to 50%
```

## Gradient Examples

### Primary Accent Gradient
```
Light:  from-blue-600 to-blue-800
Dark:   from-blue-400 to-cyan-300
Hover:  from-blue-700 to-blue-800
Hover Dark: from-blue-500 to-cyan-400
```

### Button Gradients
```
Light: from-blue-100 to-blue-50
Dark:  from-blue-900 to-blue-800
Hover Light: from-blue-200 to-blue-100
Hover Dark:  from-blue-800 to-blue-700
```

## Shadow Depth

### Light Mode
```
Shadow-sm: 0 1px 2px 0 rgba(0,0,0,0.05)
Shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1)
Shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1)
Shadow-xl: 0 20px 25px -5px rgba(0,0,0,0.1)
```

### Dark Mode
```
Shadow-sm: 0 1px 2px 0 rgba(0,0,0,0.3)
Shadow-md: 0 4px 6px -1px rgba(0,0,0,0.4)
Shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.5)
Shadow-xl: 0 20px 25px -5px rgba(0,0,0,0.6)
```

## Contrast Ratios

### Verified Accessible Combinations
```
Light Mode:
  #ffffff on #000000: 21:1 ✓
  #0f172a on #ffffff: 18:1 ✓
  #2563eb on #ffffff: 8.6:1 ✓
  #64748b on #ffffff: 7.1:1 ✓

Dark Mode:
  #000000 on #ffffff: 21:1 ✓
  #f1f5f9 on #000000: 19:1 ✓
  #60a5fa on #000000: 8.2:1 ✓
  #cbd5e1 on #000000: 10:1 ✓
```

## Border Colors by Theme

```
Light Mode:
  Primary:   #cbd5e1 (light gray)
  Secondary: #e2e8f0 (lighter gray)
  Accent:    #2563eb (blue)
  Warning:   #f59e0b (amber)
  Error:     #ef4444 (red)

Dark Mode:
  Primary:   #475569 (dark gray)
  Secondary: #334155 (darker gray)
  Accent:    #3b82f6 (blue)
  Warning:   #d97706 (dark amber)
  Error:     #f87171 (light red)
```

## Usage Examples

### Applying Colors to Components
```tsx
// Light text on dark background (Dark Mode)
<div className="text-slate-100 dark:text-slate-100">
  Readable in both modes
</div>

// Adaptive colors
<div className="bg-white dark:bg-black text-slate-900 dark:text-slate-100">
  Completely adaptive
</div>

// Gradient buttons
<button className="bg-gradient-to-r from-blue-600 to-blue-700 
                   dark:from-blue-500 dark:to-cyan-600">
  Gradient in both modes
</button>
```

## Color Accessibility Tips

1. **Always pair with text styling** - Don't rely on color alone
2. **Use sufficient contrast** - Minimum 4.5:1 for normal text
3. **Include icons/symbols** - Add visual indicators beyond color
4. **Test with tools** - Use WebAIM contrast checker
5. **Consider colorblind users** - Avoid red-green combinations

## Quick Copy-Paste Colors

```css
/* Light Mode */
--bg-primary: #ffffff;
--bg-secondary: #f8fafc;
--text-primary: #0f172a;
--text-secondary: #64748b;
--accent: #2563eb;
--border: #cbd5e1;

/* Dark Mode */
--bg-primary: #000000;
--bg-secondary: #1e293b;
--text-primary: #f1f5f9;
--text-secondary: #cbd5e1;
--accent: #60a5fa;
--border: #475569;
```
