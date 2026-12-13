# Phase 5: Advanced Redesign & Smart Content Adaptation - Implementation Guide

## Overview
This phase introduces a comprehensive redesign of the diagram interface with advanced visual optimizations for dark mode, intelligent content-type detection, and interactive features.

## New Components & Systems

### 1. Smart Content Adapter (`lib/contentAdapter.ts`)
Detects input type and applies optimized display strategies.

**Key Functions:**

#### `analyzeContentType(prompt: string): ContentAnalysis`
Analyzes user input and returns:
- `inputType`: "conceptual" | "procedural" | "math" | "general"
- `displayMode`: "concept-web" | "step-by-step" | "formula" | "definition" | "mixed"
- `suggestedLayout`: "hierarchical" | "linear" | "circular" | "grid"
- `emphasis`: "definition" | "steps" | "formula" | "explanation"

**Examples:**
```typescript
// Procedural query
analyzeContentType("how to make a pizza")
// Returns: { inputType: "procedural", displayMode: "step-by-step", suggestedLayout: "linear", ... }

// Math query
analyzeContentType("solve quadratic equation")
// Returns: { inputType: "math", displayMode: "formula", suggestedLayout: "hierarchical", ... }

// Conceptual query
analyzeContentType("explain photosynthesis")
// Returns: { inputType: "conceptual", displayMode: "concept-web", suggestedLayout: "circular", ... }
```

#### `getNodeHints(contentType: ContentAnalysis)`
Returns styling hints:
```typescript
{
  icon: string,           // emoji icon
  prefix: string,         // "Step", "Formula:", etc.
  style: string,          // visual style to apply
  color: string           // accent color hex
}
```

#### `suggestAccentColor(contentType: ContentAnalysis): string`
Returns accent color based on type:
- Procedural: amber (#f59e0b)
- Math: violet (#8b5cf6)
- Conceptual: cyan (#06b6d4)
- General: blue (#3b82f6)

#### `getNodeIcon(nodeTitle: string, contentType: ContentAnalysis): string`
Returns contextual emoji:
- Procedural: 🎬 (start), ⏱️ (wait), 🍽️ (serve), etc.
- Math: ∑ (formula), ✓ (solution), etc.
- General: 📖 (definition), 💡 (idea), etc.

### 2. Enhanced Node Card (`components/NodeCardEnhanced.tsx`)

**New Features:**
- Content-type detection with automatic accent colors
- Glowing borders with neon effects
- Icons based on node content
- Enhanced typography (18px+ titles, large readable text)
- Rounded corners (24px) with depth
- Smart text contrast management

**Color Schemes by Content Type:**

| Type | Accent | Glow | Text |
|------|--------|------|------|
| Procedural | Amber (#f59e0b) | Amber glow | amber-300 |
| Math | Violet (#8b5cf6) | Violet glow | violet-300 |
| Conceptual | Cyan (#06b6d4) | Cyan glow | cyan-300 |
| General | Blue (#3b82f6) | Blue glow | blue-300 |

**Glow Effects:**
- Border glow: `0 0 20px rgba(accent, 0.6)`
- Full shadow: `0 10px 30px rgba(0,0,0,0.4)` + border glow
- Hover enhancement: Glow intensity increases by 50%

**Typography:**
- Title: 18px, font-bold, accent color
- Summary: 14px, font-semibold, light gray
- Details: 12px, light gray, with checkmarks
- Buttons: 12px, font-bold, colored

### 3. Enhanced Edge Rendering (`components/CustomEdge.tsx`)

**Improvements:**
- Neon glow effects on all connector lines
- Color-aware edge styling based on label
- Soft pulsing animations for better visibility
- Secondary glow layer for enhanced depth
- Improved dash animation (30s duration)
- Backdrop-blurred labels with colored borders

**Edge Effects:**
- Main stroke: 6-7px width (selected/hover)
- Neon glow: `drop-shadow(0 0 20px colorGlow80)`
- Secondary blur: Adds depth with 8-10px stroke at 10% opacity
- Dash animation: 30s smooth flow with continuous motion

**Label Styling:**
- Backdrop blur: 10px blur effect
- Border: 2px colored with rounded corners
- Glow on hover: `0 0 30px colorGlow80, 0 0 60px colorGlow40`
- Animated pulse indicator dot

### 4. Schema Updates (`lib/schema.ts`)

**Enhanced Instructions for Content-Aware Generation:**

#### For Procedural Queries:
- Use numbered steps (Step 1, Step 2, etc.)
- Ensure logical sequential ordering
- Include preparation, main, completion phases
- Each step has detailed sub-actions

#### For Math Queries:
- Start with main formula/problem
- Create branches for: definition, example, solution, special cases
- Include mathematical notation
- Use clear algebraic expressions

#### For Conceptual Queries:
- Organize as concept web
- Branch into: definition, importance, applications, related concepts
- Non-linear branching (circular structure)
- Focus on relationships

## Integration with Existing Systems

### 1. Using Content Adapter in Components

```typescript
import { analyzeContentType, getNodeIcon } from "@/lib/contentAdapter";

// In your component
const contentAnalysis = analyzeContentType(userInput);
const nodeIcon = getNodeIcon(title, contentAnalysis);

// Apply styling
const accentColor = contentAnalysis.inputType === "procedural" 
  ? "#f59e0b" 
  : "#3b82f6";
```

### 2. Updating API Calls

When sending prompts to OpenAI, include the schema instructions with content type guidance:

```typescript
const analysis = analyzeContentType(userPrompt);
const systemPrompt = buildSystemPrompt(analysis);
// Send to API with content-aware instructions
```

### 3. Styling Node Components

```tsx
<div 
  style={{
    boxShadow: `0 0 20px ${accentColor}60, 0 10px 30px rgba(0,0,0,0.4)`,
    borderColor: accentColor
  }}
>
  {nodeIcon} {title}
</div>
```

## Dark Mode Optimization

### Background
- Deep black (#000000) base
- Gradient overlays for depth
- Grid opacity: 15% for subtle visibility

### Text Colors
- High contrast light colors: #f1f5f9, #cbd5e1
- Title: Accent-colored (bright cyan, amber, violet, etc.)
- Summary: Light gray #e2e8f0
- Details: Light gray #cbd5e1

### Glow Effects
- All glows calibrated for dark backgrounds
- 20px spread for subtle presence
- Hover: 25px spread with 80% opacity
- Uses backdrop-blur for glass morphism effect

### Example Dark Mode Node
```css
.dark .node-card-enhanced {
  background: linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2));
  border: 2px solid rgba(accent, 0.6);
  box-shadow: 0 0 20px rgba(accent, 0.6), 0 10px 30px rgba(0,0,0,0.4);
}
```

## Color Palette Reference

### Neon Accents
- Cyan: #06b6d4 (conceptual)
- Amber: #f59e0b (procedural)
- Violet: #8b5cf6 (math)
- Blue: #3b82f6 (general)
- Magenta: #ff00ff (alternative)
- Electric Blue: #0080ff (alternative)

### Dark Mode Text
- Primary: #f1f5f9 (brightest)
- Secondary: #cbd5e1 (medium)
- Tertiary: #94a3b8 (dimmer)
- Muted: #64748b (faintest)

### Glows
- Soft glow (default): 40% opacity
- Medium glow (hover): 60% opacity
- Strong glow (selected): 80% opacity

## Animation Timings

### Transitions
- Default: 200-300ms cubic-bezier(0.4, 0, 0.2, 1)
- Smooth: 400ms ease-in-out
- Quick: 150ms ease-out

### Animations
- Pulse: 1.5s ease-in-out infinite
- Soft glow: 3s ease-in-out infinite
- Neon pulse: 1.5s ease-in-out infinite
- Dash flow: 30s linear infinite

## File Changes Summary

| File | Changes |
|------|---------|
| `lib/contentAdapter.ts` | NEW - Smart content detection |
| `lib/schema.ts` | Updated - Content-aware instructions |
| `components/NodeCardEnhanced.tsx` | Enhanced - Glows, icons, colors |
| `components/CustomEdge.tsx` | Enhanced - Neon effects, animations |
| `app/globals.css` | Enhanced - Glow effects, improved styling |

## Testing Checklist

- [ ] Procedural query generates numbered steps
- [ ] Math query shows formulas with clarity
- [ ] Conceptual query creates web structure
- [ ] Accent colors update based on query type
- [ ] Nodes have visible glowing borders
- [ ] Edges display neon effects
- [ ] Dark mode fully optimized
- [ ] All text meets WCAG AA contrast
- [ ] Animations smooth and performant
- [ ] Icons display correctly
- [ ] Hover effects responsive
- [ ] Mobile responsive design maintained

## Performance Considerations

1. **CSS-based animations**: No JavaScript overhead
2. **Hardware acceleration**: Transforms use GPU
3. **Lazy evaluation**: Content type detected once per session
4. **Minimal reflows**: Glow effects use box-shadow (no layout changes)

## Future Enhancements

1. **Customizable accent color picker**
2. **Theme presets** (neon, pastel, high-contrast)
3. **Interactive mini-map** highlighting
4. **Node zoom/expand** animations
5. **Tooltip system** with detailed info
6. **Formula display** optimization
7. **Step numbering** system
8. **Advanced gesture** controls

## Troubleshooting

### Glows not visible
- Check dark mode is enabled
- Verify accent color isn't too similar to background
- Check browser support for CSS filters

### Icons not showing
- Verify emoji support in browser
- Check `getNodeIcon()` returns valid emoji
- Ensure content type detection working

### Performance issues
- Reduce number of simultaneous glowing nodes
- Check GPU acceleration enabled in browser
- Profile with DevTools to identify bottlenecks

## Resources

- Tailwind CSS Dark Mode: https://tailwindcss.com/docs/dark-mode
- React Flow Customization: https://reactflow.dev/
- CSS Filter Effects: https://developer.mozilla.org/en-US/docs/Web/CSS/filter
- Framer Motion: https://www.framer.com/motion/
