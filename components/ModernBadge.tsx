import { useThemeColor } from '@/hooks/useThemeColor';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

interface ModernBadgeProps {
  text: string | number;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

export function ModernBadge({
  text,
  variant = 'primary',
  size = 'medium',
  style,
}: ModernBadgeProps) {
  const primaryColor = useThemeColor({}, 'primary');
  const secondaryColor = useThemeColor({}, 'secondary');
  const successColor = useThemeColor({}, 'success');
  const warningColor = useThemeColor({}, 'warning');
  const errorColor = useThemeColor({}, 'error');
  const accentColor = useThemeColor({}, 'accent');

  const getVariantColors = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: `${primaryColor}20`,
          textColor: primaryColor,
        };
      case 'secondary':
        return {
          backgroundColor: `${secondaryColor}20`,
          textColor: secondaryColor,
        };
      case 'success':
        return {
          backgroundColor: `${successColor}20`,
          textColor: successColor,
        };
      case 'warning':
        return {
          backgroundColor: `${warningColor}20`,
          textColor: warningColor,
        };
      case 'error':
        return {
          backgroundColor: `${errorColor}20`,
          textColor: errorColor,
        };
      case 'info':
        return {
          backgroundColor: `${accentColor}20`,
          textColor: accentColor,
        };
      default:
        return {
          backgroundColor: `${primaryColor}20`,
          textColor: primaryColor,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: 6,
          paddingVertical: 2,
          fontSize: 10,
          borderRadius: 8,
        };
      case 'large':
        return {
          paddingHorizontal: 12,
          paddingVertical: 6,
          fontSize: 14,
          borderRadius: 16,
        };
      default:
        return {
          paddingHorizontal: 8,
          paddingVertical: 4,
          fontSize: 12,
          borderRadius: 12,
        };
    }
  };

  const colors = getVariantColors();
  const sizeStyles = getSizeStyles();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.backgroundColor,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          paddingVertical: sizeStyles.paddingVertical,
          borderRadius: sizeStyles.borderRadius,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: colors.textColor,
            fontSize: sizeStyles.fontSize,
            fontWeight: '600',
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
  text: {
    textAlign: 'center',
  },
}); 