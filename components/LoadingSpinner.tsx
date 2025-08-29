import { useThemeColor } from '@/hooks/useThemeColor';
import React from 'react';
import { ActivityIndicator, StyleSheet, View, ViewStyle } from 'react-native';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
  style?: ViewStyle;
}

export function LoadingSpinner({ 
  size = 'medium', 
  color,
  style 
}: LoadingSpinnerProps) {
  const primaryColor = useThemeColor({}, 'primary');
  const spinnerColor = color || primaryColor;



  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator
        size={size === 'large' ? 'large' : 'small'}
        color={spinnerColor}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 