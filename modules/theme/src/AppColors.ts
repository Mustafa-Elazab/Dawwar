export default {
  // Helper colors.
  transparent: 'transparent',

  // Theme colors.
  // Grocery App - Big Cart Design Theme
  // Base seed color for the theme (Green for fresh grocery feel).
  seed: '#2E7D32',

  // Light theme colors.
  themeLight: {
    primary: '#2E7D32', // Green - primary grocery color
    onPrimary: '#FFFFFF',
    primaryContainer: '#C8E6C9', // Light green container
    onPrimaryContainer: '#1B5E20',
    secondary: '#FF6F00', // Orange accent for deals/promotions
    onSecondary: '#FFFFFF',
    secondaryContainer: '#FFE0B2',
    onSecondaryContainer: '#E65100',
    tertiary: '#1976D2', // Blue for info/actions
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#BBDEFB',
    onTertiaryContainer: '#0D47A1',
    error: '#D32F2F',
    onError: '#FFFFFF',
    errorContainer: '#FFCDD2',
    onErrorContainer: '#B71C1C',
    background: '#F5F5F5', // Light gray background
    onBackground: '#212121',
    surface: '#FFFFFF',
    onSurface: '#212121',
    surfaceVariant: '#F1F8E9', // Very light green tint
    onSurfaceVariant: '#424242',
    outline: '#BDBDBD',
    outlineVariant: '#E0E0E0',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#212121',
    inverseOnSurface: '#FFFFFF',
    inversePrimary: '#81C784',
    elevation: {
      level0: 'transparent',
      level1: 'rgb(250, 250, 250)',
      level2: 'rgb(245, 245, 245)',
      level3: 'rgb(240, 240, 240)',
      level4: 'rgb(235, 235, 235)',
      level5: 'rgb(230, 230, 230)',
    },
    surfaceDisabled: 'rgba(33, 33, 33, 0.12)',
    onSurfaceDisabled: 'rgba(33, 33, 33, 0.38)',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },

  // Dark theme colors.
  themeDark: {
    primary: '#81C784', // Light green for dark mode
    onPrimary: '#1B5E20',
    primaryContainer: '#2E7D32',
    onPrimaryContainer: '#C8E6C9',
    secondary: '#FFB74D', // Light orange
    onSecondary: '#E65100',
    secondaryContainer: '#FF6F00',
    onSecondaryContainer: '#FFE0B2',
    tertiary: '#64B5F6', // Light blue
    onTertiary: '#0D47A1',
    tertiaryContainer: '#1976D2',
    onTertiaryContainer: '#BBDEFB',
    error: '#EF5350',
    onError: '#B71C1C',
    errorContainer: '#D32F2F',
    onErrorContainer: '#FFCDD2',
    background: '#121212',
    onBackground: '#E0E0E0',
    surface: '#1E1E1E',
    onSurface: '#E0E0E0',
    surfaceVariant: '#2C2C2C',
    onSurfaceVariant: '#BDBDBD',
    outline: '#616161',
    outlineVariant: '#424242',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#E0E0E0',
    inverseOnSurface: '#121212',
    inversePrimary: '#2E7D32',
    elevation: {
      level0: 'transparent',
      level1: 'rgb(30, 30, 30)',
      level2: 'rgb(35, 35, 35)',
      level3: 'rgb(40, 40, 40)',
      level4: 'rgb(42, 42, 42)',
      level5: 'rgb(45, 45, 45)',
    },
    surfaceDisabled: 'rgba(224, 224, 224, 0.12)',
    onSurfaceDisabled: 'rgba(224, 224, 224, 0.38)',
    backdrop: 'rgba(0, 0, 0, 0.7)',
  },

  // App colors - Grocery App specific colors.
  grocery: {
    fresh: '#4CAF50', // Fresh produce green
    discount: '#FF5722', // Discount/Deal red-orange
    organic: '#8BC34A', // Organic badge green
    rating: '#FFC107', // Star rating yellow
    delivery: '#2196F3', // Delivery info blue
    favorite: '#E91E63', // Favorite heart pink
    cart: '#FF9800', // Cart badge orange
  },
};
