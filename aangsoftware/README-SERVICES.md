# Services Section - AangSoftware

## Overview

Premium "Our Services" page built with Apple × Stripe design inspiration. 6 glassmorphic service cards showcasing AangSoftware's core offerings. Fully responsive, accessible, and optimized for trust-building and user engagement.

## Files

- **pages/services.html** - Main HTML structure (143 lines)
- **assets/css/services.css** - Premium CSS with glassmorphism (492 lines)
- **assets/js/services.js** - Micro-interactions and accessibility (177 lines)

## Features

### Design Language

- **Glassmorphism**: 20px backdrop blur on cards with soft inset shadows
- **Brand Colors**: Royal Blue (#1B41A7) 30%, Orange (#F5821F) 10%, White 60%
- **Typography**: Manrope font throughout (weights: 400-800)
- **Grid Layout**: 3 columns on desktop, 2 on tablet, 1 on mobile
- **Soft Gradients**: White to light blue background for premium feel

### Services Included

1. **Custom Software Development** - Tailor-built solutions designed for your business needs
2. **Website Development** - Modern, responsive websites that convert visitors into customers
3. **Mobile App Development** - Native and cross-platform mobile applications
4. **ERP & CRM Solutions** - Integrated enterprise systems for operations and customer relations
5. **AI & Business Automation** - AI and automation to eliminate repetitive tasks
6. **Cloud & API Integration** - Seamless cloud migrations and system integrations

### Interactive Elements

#### Card Hover Effects
- **Lift Animation**: Cards translate up 8px smoothly
- **Blue Glow**: 30px box-shadow with brand blue at 15% opacity
- **Border Enhancement**: Increased opacity from 0.1 to 0.3
- **Icon Animation**: Scale 1.1x, slight 5deg rotation, color change to orange
- **Link Underline**: Orange accent underline slides in from left
- **Link Motion**: Translates right 4px on hover

#### Ripple Effect
- Click-triggered ripple animation originating from mouse position
- Smooth scale animation (0 → 4x) over 600ms
- Orange ripple color with decreasing opacity

#### Focus States
- 3px solid orange outline for keyboard navigation
- 2px outline offset for accessibility compliance
- Works on all interactive elements (cards, links, buttons)

#### Card Blur Effect
- On hover, other cards fade to 0.8 opacity and apply 0.5px blur
- Creates focus-drawing effect highlighting the hovered card

### Responsive Breakpoints

```
Desktop (1200px+)  → 3-column grid, full spacing
Tablet (768px)     → 3-column grid, reduced spacing
Mobile (480px)     → 1-column stack, optimized padding
```

### Performance Optimizations

- GPU-accelerated transforms (transform, opacity)
- Intersection Observer for scroll animations
- Debounced resize event handler (250ms)
- Lazy animation triggers to reduce repaints
- Minimal reflows with CSS-based effects

### Accessibility

- Keyboard navigation with Tab key
- Focus indicators meeting WCAG AA contrast standards
- ARIA labels on interactive cards
- Reduced motion support via `prefers-reduced-motion`
- Semantic HTML with proper heading hierarchy
- Alt text on all meaningful images

## Color Palette

```css
--color-primary: #1B41A7      /* Royal Blue - Main brand color */
--color-accent: #F5821F       /* Orange - CTA and highlights */
--color-white: #FFFFFF        /* White - Card backgrounds */
--color-bg: #F8FAFB          /* Off-white - Section background */
--color-text: #1F2937        /* Dark gray - Body text */
--color-text-light: #6B7280  /* Light gray - Secondary text */
```

## Animation Timing

- **Fast**: 0.2s (hover underlines, state changes)
- **Base**: 0.3s (card lifts, icon rotations)
- **Slow**: 0.5s (entrance animations, complex transforms)
- **Entrance Delay**: 0.3s base + 0.05s stagger per card

## Font Stack

```
Font: Manrope (Google Fonts)
Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extra bold)
Fallback: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
```

## CTA Section

Premium blue gradient background with orange accent glow effect. White button with orange hover state. Designed to encourage visitors to start their project.

## Testing

All sections tested across:
- Desktop (1280x700)
- Tablet (768px)
- Mobile (390px)
- Dark/Light color schemes
- Keyboard navigation
- Mouse hover interactions

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Integration Notes

- Page is standalone and can be linked from main navigation
- CSS uses CSS custom properties for easy theming
- JavaScript includes graceful degradation for older browsers
- Fully compatible with existing AangSoftware brand system
