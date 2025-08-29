import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  variant?: 'default' | 'card' | 'surface' | 'surfaceVariant';
};

export function ThemedView({ 
  style, 
  lightColor, 
  darkColor, 
  variant = 'default',
  ...otherProps 
}: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  const cardColor = useThemeColor({}, 'card');
  const surfaceColor = useThemeColor({}, 'surface');
  const surfaceVariantColor = useThemeColor({}, 'surfaceVariant');
  const borderColor = useThemeColor({}, 'border');

  const getBackgroundColor = () => {
    switch (variant) {
      case 'card':
        return cardColor;
      case 'surface':
        return surfaceColor;
      case 'surfaceVariant':
        return surfaceVariantColor;
      default:
        return backgroundColor;
    }
  };

  const getCardStyle = () => {
    if (variant === 'card') {
      return {
        backgroundColor: getBackgroundColor(),
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
        borderWidth: 1,
        borderColor: borderColor,
      };
    }
    return { backgroundColor: getBackgroundColor() };
  };

  return <View style={[getCardStyle(), style]} {...otherProps} />;
}
