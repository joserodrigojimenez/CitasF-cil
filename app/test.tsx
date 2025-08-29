import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ModernButton } from '@/components/ModernButton';
import { ModernInput } from '@/components/ModernInput';
import { ThemedText } from '@/components/ThemedText';

export default function TestScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Background */}
      <View style={styles.backgroundGradient} />
      
      {/* Content */}
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="calendar" size={48} color="#ffffff" />
          </View>
          <ThemedText type="title" style={styles.appName}>
            CitasFácil
          </ThemedText>
          <ThemedText type="body" style={styles.tagline}>
            Gestiona tus citas de manera inteligente
          </ThemedText>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <ModernInput
            placeholder="Correo electrónico"
            leftIcon="mail"
            containerStyle={styles.inputContainer}
          />
          
          <ModernInput
            placeholder="Contraseña"
            leftIcon="lock-closed"
            rightIcon="eye"
            containerStyle={styles.inputContainer}
          />
          
          <ModernButton
            title="Iniciar Sesión"
            onPress={() => {}}
            variant="white"
            size="large"
            style={styles.button}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366f1',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#6366f1',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  appName: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  tagline: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  form: {
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  button: {
    marginTop: 20,
  },
}); 