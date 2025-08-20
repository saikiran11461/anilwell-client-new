// Color palette for the Aniwell Interior Design App
// Primary color: #E86A0A (Orange)

export const colors = {
  // Primary Colors
  primary: '#E86A0A',           // Main brand orange
  primaryLight: '#FF8F3A',      // Lighter orange for hover states
  primaryDark: '#B8540A',       // Darker orange for pressed states
  primaryOpacity10: '#E86A0A1A', // Primary with 10% opacity
  primaryOpacity20: '#E86A0A33', // Primary with 20% opacity
  primaryOpacity50: '#E86A0A80', // Primary with 50% opacity

  // Secondary Colors
  secondary: '#2C3E50',         // Dark blue-gray for professional look
  secondaryLight: '#34495E',    // Lighter secondary
  secondaryDark: '#1B2631',     // Darker secondary

  // Accent Colors
  accent: '#F39C12',            // Golden yellow for highlights
  accentLight: '#F4D03F',       // Light golden
  accentDark: '#D68910',        // Dark golden

  // Neutral Colors
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F8F9FA',           // Very light gray
  gray100: '#F1F3F4',          // Light gray for backgrounds
  gray200: '#E8EAED',          // Border gray
  gray300: '#DADCE0',          // Disabled text
  gray400: '#9AA0A6',          // Placeholder text
  gray500: '#5F6368',          // Secondary text
  gray600: '#3C4043',          // Primary text
  gray700: '#202124',          // Headings
  gray800: '#1A1A1A',          // Dark text
  gray900: '#0D0D0D',          // Darkest text

  // Background Colors
  background: '#FFFFFF',        // Main background
  backgroundSecondary: '#F8F9FA', // Card backgrounds
  backgroundTertiary: '#F1F3F4', // Section backgrounds

  // Text Colors
  textPrimary: '#202124',       // Main text
  textSecondary: '#5F6368',     // Secondary text
  textTertiary: '#9AA0A6',      // Tertiary text
  textInverse: '#FFFFFF',       // White text for dark backgrounds
  textOnPrimary: '#FFFFFF',     // Text on primary color

  // Status Colors
  success: '#34A853',           // Green for success states
  successLight: '#81C784',      // Light green
  successDark: '#2E7D32',       // Dark green

  warning: '#FBBC04',           // Yellow for warning states
  warningLight: '#FFF176',      // Light yellow
  warningDark: '#F57F17',       // Dark yellow

  error: '#EA4335',             // Red for error states
  errorLight: '#E57373',        // Light red
  errorDark: '#C62828',         // Dark red

  info: '#4285F4',              // Blue for info states
  infoLight: '#64B5F6',         // Light blue
  infoDark: '#1565C0',          // Dark blue

  // Border Colors
  border: '#E8EAED',           // Default border
  borderLight: '#F1F3F4',      // Light border
  borderDark: '#DADCE0',       // Dark border

  // Shadow Colors
  shadow: '#00000026',          // Default shadow (black with 15% opacity)
  shadowLight: '#0000001A',     // Light shadow (black with 10% opacity)
  shadowDark: '#00000040',      // Dark shadow (black with 25% opacity)

  // Interior Design Specific Colors
  wood: '#8B4513',              // Wood brown
  woodLight: '#CD853F',         // Light wood
  woodDark: '#654321',          // Dark wood

  stone: '#808080',             // Stone gray
  stoneLight: '#A9A9A9',        // Light stone
  stoneDark: '#696969',         // Dark stone

  fabric: '#F5F5DC',            // Beige for fabrics
  fabricLight: '#FAF0E6',       // Light fabric
  fabricDark: '#DDBF94',        // Dark fabric

  metal: '#C0C0C0',             // Silver for metal accents
  metalLight: '#E5E5E5',        // Light metal
  metalDark: '#A9A9A9',         // Dark metal
};

// Color themes for different sections
export const themes = {
  // Light theme (default)
  light: {
    background: colors.white,
    surface: colors.backgroundSecondary,
    primary: colors.primary,
    text: colors.textPrimary,
    textSecondary: colors.textSecondary,
    border: colors.border,
  },

  // Dark theme (for future use)
  dark: {
    background: colors.gray900,
    surface: colors.gray800,
    primary: colors.primary,
    text: colors.white,
    textSecondary: colors.gray300,
    border: colors.gray600,
  },

  // Card theme
  card: {
    background: colors.white,
    border: colors.border,
    shadow: colors.shadow,
  },

  // Header theme
  header: {
    background: colors.white,
    text: colors.textPrimary,
    border: colors.border,
    accent: colors.primary,
  },

  // Navigation theme
  navigation: {
    background: colors.white,
    active: colors.primary,
    inactive: colors.gray400,
    border: colors.border,
  },
};

// Utility functions for color manipulation
export const colorUtils = {
  // Add opacity to any color
  withOpacity: (color, opacity) => `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`,
  
  // Get color with specific opacity
  getOpacity: (color, opacity) => {
    const opacityHex = Math.round(opacity * 255).toString(16).padStart(2, '0');
    return color.length === 7 ? `${color}${opacityHex}` : color;
  },
};

export default colors;
