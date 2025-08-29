/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#6366f1'; // Modern indigo
const tintColorDark = '#a5b4fc'; // Light indigo for dark mode

export const Colors = {
  light: {
    text: '#1f2937', // Dark gray for better readability
    background: '#ffffff',
    tint: tintColorLight,
    icon: '#6b7280', // Medium gray
    tabIconDefault: '#9ca3af', // Light gray
    tabIconSelected: tintColorLight,
    card: '#f9fafb', // Very light gray for cards
    border: '#e5e7eb', // Light border
    primary: '#6366f1', // Indigo
    secondary: '#8b5cf6', // Purple
    accent: '#06b6d4', // Cyan
    success: '#10b981', // Emerald
    warning: '#f59e0b', // Amber
    error: '#ef4444', // Red
    surface: '#ffffff',
    surfaceVariant: '#f3f4f6',
  },
  dark: {
    text: '#f9fafb', // Light gray for dark mode
    background: '#111827', // Dark blue-gray
    tint: tintColorDark,
    icon: '#9ca3af', // Medium gray
    tabIconDefault: '#6b7280', // Darker gray
    tabIconSelected: tintColorDark,
    card: '#1f2937', // Dark card background
    border: '#374151', // Dark border
    primary: '#a5b4fc', // Light indigo
    secondary: '#c4b5fd', // Light purple
    accent: '#67e8f9', // Light cyan
    success: '#6ee7b7', // Light emerald
    warning: '#fcd34d', // Light amber
    error: '#f87171', // Light red
    surface: '#1f2937',
    surfaceVariant: '#374151',
  },
};
