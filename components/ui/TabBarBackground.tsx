import { BlurView } from 'expo-blur';
import { Platform, StyleSheet } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export default function TabBarBackground() {
  const backgroundColor = useThemeColor({}, 'background');
  const borderColor = useThemeColor({}, 'border');

  if (Platform.OS === 'ios') {
    return (
      <BlurView
        intensity={80}
        style={[
          StyleSheet.absoluteFill,
          {
            borderTopWidth: 1,
            borderTopColor: borderColor,
          },
        ]}
      />
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor,
        borderTopWidth: 1,
        borderTopColor: borderColor,
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)',
      }}
    />
  );
}

export function useBottomTabOverflow() {
  return 0;
}
