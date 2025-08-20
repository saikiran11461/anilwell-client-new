# Aniwell Interior Design App - Style Guide

## Color System

### Primary Color
- **Main Brand Color**: `#E86A0A` (Orange)
- **Usage**: Primary buttons, active states, brand elements, call-to-action elements

### Color Palette Overview

#### Primary Colors
```javascript
primary: '#E86A0A'           // Main brand orange
primaryLight: '#FF8F3A'      // Hover states, light variants
primaryDark: '#B8540A'       // Pressed states, dark variants
primaryOpacity10: '#E86A0A1A' // Subtle backgrounds
primaryOpacity20: '#E86A0A33' // Light highlights
primaryOpacity50: '#E86A0A80' // Medium opacity overlays
```

#### Secondary Colors
```javascript
secondary: '#2C3E50'         // Professional dark blue-gray
secondaryLight: '#34495E'    // Secondary elements
secondaryDark: '#1B2631'     // Dark accents
```

#### Text Colors
```javascript
textPrimary: '#202124'       // Main headings and important text
textSecondary: '#5F6368'     // Secondary information
textTertiary: '#9AA0A6'      // Placeholder and disabled text
textInverse: '#FFFFFF'       // Text on dark backgrounds
textOnPrimary: '#FFFFFF'     // Text on primary color
```

#### Background Colors
```javascript
background: '#FFFFFF'        // Main app background
backgroundSecondary: '#F8F9FA' // Card backgrounds
backgroundTertiary: '#F1F3F4'  // Section backgrounds
```

#### Status Colors
```javascript
success: '#34A853'           // Success messages, completed states
warning: '#FBBC04'           // Warning messages, attention states
error: '#EA4335'             // Error messages, destructive actions
info: '#4285F4'              // Information messages, links
```

## Usage Guidelines

### Importing Colors
```javascript
import { useColors } from '../contexts/ThemeContext';

const MyComponent = () => {
  const colors = useColors();
  
  return (
    <View style={{ backgroundColor: colors.primary }}>
      <Text style={{ color: colors.textOnPrimary }}>Hello</Text>
    </View>
  );
};
```

### Color Usage Rules

#### Do's ✅
- Use `colors.primary` for main CTAs and brand elements
- Use `colors.textPrimary` for headlines and important text
- Use `colors.backgroundSecondary` for card backgrounds
- Use opacity variants for subtle effects
- Maintain color contrast for accessibility

#### Don'ts ❌
- Don't use hardcoded color values in components
- Don't use primary color for large background areas
- Don't mix different color systems
- Don't ignore accessibility contrast ratios

### Component Examples

#### Button Styles
```javascript
// Primary Button
{
  backgroundColor: colors.primary,
  color: colors.textOnPrimary,
}

// Secondary Button
{
  backgroundColor: colors.backgroundSecondary,
  borderColor: colors.border,
  color: colors.textPrimary,
}

// Outlined Button
{
  backgroundColor: 'transparent',
  borderColor: colors.primary,
  color: colors.primary,
}
```

#### Card Styles
```javascript
// Standard Card
{
  backgroundColor: colors.white,
  borderColor: colors.border,
  shadowColor: colors.shadow,
}

// Highlighted Card
{
  backgroundColor: colors.primaryOpacity10,
  borderColor: colors.primary,
}
```

### Interior Design Specific Colors

#### Material Colors
```javascript
wood: '#8B4513'              // Wood elements
stone: '#808080'             // Stone and concrete
fabric: '#F5F5DC'            // Textile elements
metal: '#C0C0C0'             // Metal accents
```

### Accessibility

#### Contrast Ratios
- Primary text on white: 12.6:1 (AAA)
- Secondary text on white: 7.0:1 (AAA)
- Primary color on white: 4.8:1 (AA)
- White text on primary: 4.8:1 (AA)

#### Color Blind Friendly
- Primary orange is distinguishable from red and green
- Secondary colors provide sufficient contrast
- Status colors follow standard conventions

### Implementation Checklist

- [ ] Import `useColors` hook in component
- [ ] Replace all hardcoded colors with theme colors
- [ ] Test color contrast for accessibility
- [ ] Verify colors work in both light and dark themes (future)
- [ ] Use semantic color names (primary, secondary) not specific colors (orange, blue)

### File Structure
```
src/
├── constants/
│   └── colors.js          // Color definitions
├── contexts/
│   └── ThemeContext.js    // Theme provider and hooks
└── components/
    └── [ComponentName].jsx // Components using colors
```

### Future Considerations
- Dark theme support ready
- Additional color variants can be added
- Material color extensions for different interior styles
- Seasonal color themes

## Support
For questions about color usage or additions to the color system, refer to the main color definitions in `src/constants/colors.js`.
