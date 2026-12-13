# Phase 5 Quick Reference - Developer Cheat Sheet

## Content Detection

```typescript
import { analyzeContentType } from "@/lib/contentAdapter";

const analysis = analyzeContentType("how to make pizza");

// Returns:
{
  inputType: "procedural",           // "procedural" | "math" | "conceptual" | "general"
  displayMode: "step-by-step",       // Suggested display format
  isProcedural: true,
  isMath: false,
  isConceptual: false,
  suggestedLayout: "linear",
  emphasis: "steps"
}
```

## Accent Colors

```typescript
import { suggestAccentColor } from "@/lib/contentAdapter";

suggestAccentColor(analysis);
// Procedural: #f59e0b (Amber)
// Math:       #8b5cf6 (Violet)
// Conceptual: #06b6d4 (Cyan)
// General:    #3b82f6 (Blue)
```

## Node Icons

```typescript
import { getNodeIcon } from "@/lib/contentAdapter";

getNodeIcon("Prepare ingredients", analysis);
// Returns: "📦" for procedural
// Returns: "∑" for math
// Returns: "💡" for conceptual
```

## Node Card Styling

```tsx
<NodeCardEnhanced
  data={{
    title: "Your Title",
    content: "Multi-line\ncontent",
    variant: "model"
  }}
/>

// Automatically:
// - Detects content type
// - Applies accent color
// - Shows icon
// - Renders glow
```

## CSS Glow Effects

```css
/* Node glow */
box-shadow: 0 0 20px rgba(accent, 0.6), 0 10px 30px rgba(0,0,0,0.4);

/* Hover glow (stronger) */
box-shadow: 0 0 25px rgba(accent, 0.8), 0 10px 30px rgba(0,0,0,0.4);

/* Edge glow */
filter: drop-shadow(0 0 20px rgba(accent, 0.8));
```

## Color Palette Quick Look

| Type | Accent | Hex Code | Usage |
|------|--------|----------|-------|
| Procedural | Amber | #f59e0b | Steps, sequential |
| Math | Violet | #8b5cf6 | Formulas, equations |
| Conceptual | Cyan | #06b6d4 | Ideas, relationships |
| General | Blue | #3b82f6 | Default fallback |

## Dark Mode Text Colors

| Level | Color | Hex Code | Use For |
|-------|-------|----------|---------|
| Brightest | Light Gray | #f1f5f9 | Titles, headings |
| Bright | Light Gray | #e2e8f0 | Primary text |
| Medium | Gray | #cbd5e1 | Secondary text |
| Dim | Gray | #94a3b8 | Tertiary text |

## Animation Timings

```css
/* Default transitions */
transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);

/* Quick animations */
animation: pulse 2s ease-in-out infinite;

/* Smooth animations */
animation: glow 3s ease-in-out infinite;

/* Fast animations */
animation: rotate 1.5s ease-in-out infinite;
```

## Common Code Patterns

### Detecting & Styling by Type

```typescript
const analysis = analyzeContentType(title);
let color = "#3b82f6"; // default

if (analysis.isProcedural) color = "#f59e0b";
if (analysis.isMath) color = "#8b5cf6";
if (analysis.isConceptual) color = "#06b6d4";

// Apply color
const style = {
  borderColor: color,
  boxShadow: `0 0 20px ${color}80, 0 10px 30px rgba(0,0,0,0.4)`,
  color: color
};
```

### Adding Glow to Element

```tsx
<div
  style={{
    boxShadow: `0 0 20px ${accentColor}60, 0 10px 30px rgba(0,0,0,0.4)`,
    transition: "all 300ms ease"
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.boxShadow = 
      `0 0 25px ${accentColor}80, 0 10px 30px rgba(0,0,0,0.4)`;
  }}
/>
```

### Content Type in JSX

```tsx
<div className={`
  rounded-2xl border-2 p-5
  ${isDark ? 'dark:bg-black dark:text-white' : 'bg-white'}
  ${analysis.isProcedural ? 'border-amber-500' : 'border-blue-500'}
`}>
  {getNodeIcon(title, analysis)} {title}
</div>
```

## Files to Reference

```
├── lib/
│   ├── contentAdapter.ts     ← Content detection logic
│   └── schema.ts             ← API instructions (updated)
├── components/
│   ├── NodeCardEnhanced.tsx  ← Node component (enhanced)
│   └── CustomEdge.tsx         ← Edge component (enhanced)
├── app/
│   └── globals.css           ← Global styles (updated)
└── Documentation/
    ├── PHASE_5_IMPLEMENTATION.md
    ├── VISUAL_DESIGN_GUIDE.md
    └── PHASE_5_SUMMARY.md
```

## Common Tasks

### Make a Node Glow
```tsx
style={{
  border: `2px solid ${accentColor}`,
  boxShadow: `0 0 20px ${accentColor}80, 0 10px 30px rgba(0,0,0,0.4)`,
  borderRadius: '24px',
  transition: 'all 300ms ease'
}}
```

### Detect Query Type
```typescript
const analysis = analyzeContentType(userInput);
const isProcedural = analysis.inputType === "procedural";
const isMath = analysis.inputType === "math";
const isConceptual = analysis.inputType === "conceptual";
```

### Get Proper Icon
```typescript
const icon = getNodeIcon(nodeTitle, analysis);
// Automatically returns emoji based on:
// - Content type (procedural/math/conceptual)
// - Node title keywords
```

### Apply Theme Colors
```typescript
const hints = getNodeHints(analysis);
// Returns:
{
  icon: "📋",              // Emoji
  prefix: "Step",          // Label prefix
  style: "numbered",       // Style type
  color: "#f59e0b"        // Hex color
}
```

## Mobile Responsive

```css
/* Mobile adjustments */
@media (max-width: 640px) {
  .node-card-enhanced {
    width: 90vw;           /* Fit screen */
    padding: 1rem;         /* Reduced padding */
    font-size: 14px;       /* Smaller text */
  }
  
  .react-flow__edge {
    stroke-width: 4;       /* Thinner lines */
  }
}
```

## Debugging

### Check Content Type Detection
```typescript
const analysis = analyzeContentType("your input");
console.log(analysis.inputType);        // Should log type
console.log(analysis.isProcedural);     // Boolean
console.log(analysis.emphasis);         // Emphasis type
```

### Verify Color Application
```typescript
const color = suggestAccentColor(analysis);
console.log(color);                     // Should log hex
```

### Check Icon
```typescript
const icon = getNodeIcon("Node Title", analysis);
console.log(icon);                      // Should log emoji
```

## Browser DevTools Tips

### Inspect Glow Effects
```javascript
// In console
document.querySelector('.node-card-enhanced').style.boxShadow;
// Should show: "0 0 20px rgba(...), 0 10px 30px rgba(...)"
```

### Test Animation
```javascript
// Disable animations for testing
document.body.style.animationPlayState = 'paused';
```

### Force Dark Mode
```javascript
// In console
document.documentElement.classList.add('dark');
```

## Performance Tips

1. **Lazy evaluate** content type once per session
2. **Use CSS-based** animations (not JavaScript)
3. **Hardware accelerate** with transforms
4. **Minimize** simultaneous glow effects
5. **Cache** analysis results

## Known Limitations

- Glow effects work best on dark backgrounds
- Very small screens (<320px) may need adjustments
- Some older browsers don't support CSS filters
- Mobile performance best with < 20 nodes

---

**Quick Links:**
- Full Implementation Guide: `PHASE_5_IMPLEMENTATION.md`
- Design System: `VISUAL_DESIGN_GUIDE.md`
- Full Summary: `PHASE_5_SUMMARY.md`
- API Docs: `schema.ts` comments
