import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ModernButton } from '@/components/ModernButton';
import { ModernInput } from '@/components/ModernInput';
import { ThemedText } from '@/components/ThemedText';
import { auth, db } from '../firebaseConfig';

export default function RegisterScreen() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    phone: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = 3;

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'El nombre es requerido';
        if (!formData.lastName.trim()) newErrors.lastName = 'El apellido es requerido';
        if (!formData.email.trim()) {
          newErrors.email = 'El correo es requerido';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = 'El correo no es válido';
        }
        break;
      
      case 2:
        if (!formData.password) {
          newErrors.password = 'La contraseña es requerida';
        } else if (formData.password.length < 8) {
          newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
          newErrors.password = 'La contraseña debe contener mayúsculas, minúsculas y números';
        }
        
        if (!formData.confirmPassword) {
          newErrors.confirmPassword = 'Confirma tu contraseña';
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }
        break;
      
      case 3:
        if (!formData.birthDate) newErrors.birthDate = 'La fecha de nacimiento es requerida';
        if (!formData.phone) newErrors.phone = 'El teléfono es requerido';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        handleRegister();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRegister = async () => {
    setIsLoading(true);
    
    try {
      // Crear usuario en Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      // Guardar datos adicionales en Firestore
      await setDoc(doc(db, 'users', user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        birthDate: formData.birthDate,
        phone: formData.phone,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      setIsLoading(false);
      
      Alert.alert(
        '¡Registro Exitoso!', 
        'Tu cuenta ha sido creada correctamente en Firebase.',
        [
          {
            text: 'Continuar',
            onPress: () => router.replace('/(tabs)')
          }
        ]
      );
    } catch (error: any) {
      setIsLoading(false);
      
      let errorMessage = 'Error al crear la cuenta';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Este correo electrónico ya está registrado';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'La contraseña es demasiado débil';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'El correo electrónico no es válido';
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = 'Error de conexión. Verifica tu internet';
      }
      
      Alert.alert('Error', errorMessage);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {Array.from({ length: totalSteps }, (_, index) => (
        <View key={index} style={styles.stepContainer}>
          <View style={[
            styles.stepCircle,
            currentStep > index + 1 ? styles.stepCompleted : 
            currentStep === index + 1 ? styles.stepActive : styles.stepInactive
          ]}>
            {currentStep > index + 1 ? (
              <Ionicons name="checkmark" size={16} color="#ffffff" />
            ) : (
              <ThemedText style={[
                styles.stepNumber,
                currentStep === index + 1 ? styles.stepNumberActive : styles.stepNumberInactive
              ]}>
                {index + 1}
              </ThemedText>
            )}
          </View>
          {index < totalSteps - 1 && (
            <View style={[
              styles.stepLine,
              currentStep > index + 1 ? styles.stepLineCompleted : styles.stepLineInactive
            ]} />
          )}
        </View>
      ))}
    </View>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <ThemedText type="subtitle" style={styles.stepTitle}>
              Información Personal
            </ThemedText>
            <ThemedText type="body" style={styles.stepDescription}>
              Cuéntanos sobre ti para crear tu perfil
            </ThemedText>

            <View style={styles.nameRow}>
              <ModernInput
                value={formData.firstName}
                onChangeText={(text) => updateFormData('firstName', text)}
                placeholder="Tu nombre"
                leftIcon="person"
                error={errors.firstName}
                containerStyle={styles.halfInput}
              />
              <ModernInput
                value={formData.lastName}
                onChangeText={(text) => updateFormData('lastName', text)}
                placeholder="Tu apellido"
                leftIcon="person"
                error={errors.lastName}
                containerStyle={styles.halfInput}
              />
            </View>

            <ModernInput
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              placeholder="tu@email.com"
              leftIcon="mail"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
              containerStyle={styles.inputContainer}
            />
          </>
        );

      case 2:
        return (
          <>
            <ThemedText type="subtitle" style={styles.stepTitle}>
              Seguridad
            </ThemedText>
            <ThemedText type="body" style={styles.stepDescription}>
              Crea una contraseña segura para tu cuenta
            </ThemedText>

            <ModernInput
              value={formData.password}
              onChangeText={(text) => updateFormData('password', text)}
              placeholder="Tu contraseña"
              leftIcon="lock-closed"
              rightIcon={showPassword ? "eye-off" : "eye"}
              onRightIconPress={() => setShowPassword(!showPassword)}
              secureTextEntry={!showPassword}
              error={errors.password}
              containerStyle={styles.inputContainer}
            />

            <ModernInput
              value={formData.confirmPassword}
              onChangeText={(text) => updateFormData('confirmPassword', text)}
              placeholder="Confirma tu contraseña"
              leftIcon="lock-closed"
              rightIcon={showConfirmPassword ? "eye-off" : "eye"}
              onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
              secureTextEntry={!showConfirmPassword}
              error={errors.confirmPassword}
              containerStyle={styles.inputContainer}
            />

            <View style={styles.passwordRequirements}>
              <ThemedText type="defaultSemiBold" style={styles.requirementsTitle}>
                Requisitos de la contraseña:
              </ThemedText>
              <View style={styles.requirementsList}>
                <View style={styles.requirementItem}>
                  <Ionicons 
                    name={formData.password.length >= 8 ? "checkmark-circle" : "ellipse-outline"} 
                    size={16} 
                    color={formData.password.length >= 8 ? "#10b981" : "#ffffff"} 
                  />
                  <ThemedText type="caption" style={styles.requirementText}>
                    Al menos 8 caracteres
                  </ThemedText>
                </View>
                <View style={styles.requirementItem}>
                  <Ionicons 
                    name={/(?=.*[a-z])/.test(formData.password) ? "checkmark-circle" : "ellipse-outline"} 
                    size={16} 
                    color={/(?=.*[a-z])/.test(formData.password) ? "#10b981" : "#ffffff"} 
                  />
                  <ThemedText type="caption" style={styles.requirementText}>
                    Al menos una minúscula
                  </ThemedText>
                </View>
                <View style={styles.requirementItem}>
                  <Ionicons 
                    name={/(?=.*[A-Z])/.test(formData.password) ? "checkmark-circle" : "ellipse-outline"} 
                    size={16} 
                    color={/(?=.*[A-Z])/.test(formData.password) ? "#10b981" : "#ffffff"} 
                  />
                  <ThemedText type="caption" style={styles.requirementText}>
                    Al menos una mayúscula
                  </ThemedText>
                </View>
                <View style={styles.requirementItem}>
                  <Ionicons 
                    name={/(?=.*\d)/.test(formData.password) ? "checkmark-circle" : "ellipse-outline"} 
                    size={16} 
                    color={/(?=.*\d)/.test(formData.password) ? "#10b981" : "#ffffff"} 
                  />
                  <ThemedText type="caption" style={styles.requirementText}>
                    Al menos un número
                  </ThemedText>
                </View>
              </View>
            </View>
          </>
        );

      case 3:
        return (
          <>
            <ThemedText type="subtitle" style={styles.stepTitle}>
              Información Adicional
            </ThemedText>
            <ThemedText type="body" style={styles.stepDescription}>
              Últimos detalles para completar tu registro
            </ThemedText>

            <ModernInput
              value={formData.birthDate}
              onChangeText={(text) => updateFormData('birthDate', text)}
              placeholder="DD/MM/AAAA"
              leftIcon="calendar"
              keyboardType="numeric"
              error={errors.birthDate}
              containerStyle={styles.inputContainer}
            />

            <ModernInput
              value={formData.phone}
              onChangeText={(text) => updateFormData('phone', text)}
              placeholder="+34 600 000 000"
              leftIcon="call"
              keyboardType="phone-pad"
              error={errors.phone}
              containerStyle={styles.inputContainer}
            />

            <View style={styles.termsCard}>
              <View style={styles.termsRow}>
                <Ionicons name="shield-checkmark" size={24} color="#10b981" />
                <View style={styles.termsContent}>
                  <ThemedText type="defaultSemiBold" style={styles.termsTitle}>
                    Términos y Condiciones
                  </ThemedText>
                  <ThemedText type="caption" style={styles.termsText}>
                    Al registrarte, aceptas nuestros términos de servicio y política de privacidad
                  </ThemedText>
                </View>
              </View>
            </View>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Background */}
        <View style={styles.backgroundGradient} />
        
        {/* Header */}
        <View style={styles.header}>
          <ModernButton
            title=""
            onPress={() => router.back()}
            variant="ghost"
            size="small"
            icon={<Ionicons name="arrow-back" size={24} color="#ffffff" />}
            style={styles.backButton}
          />
          
          <View style={styles.logoContainer}>
            <Ionicons name="calendar" size={24} color="#ffffff" />
            <ThemedText type="title" style={styles.appName}>
              CitasFácil
            </ThemedText>
          </View>
        </View>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Form Content */}
        <View style={styles.formContainer}>
          {renderStepContent()}

          {/* Navigation Buttons */}
          <View style={styles.navigationButtons}>
            {currentStep > 1 && (
              <ModernButton
                title="Anterior"
                onPress={prevStep}
                variant="outline"
                size="large"
                icon={<Ionicons name="arrow-back" size={20} color="#ffffff" />}
                style={styles.navButton}
              />
            )}
            
            <ModernButton
              title={currentStep === totalSteps ? (isLoading ? "Creando cuenta..." : "Crear Cuenta") : "Siguiente"}
              onPress={nextStep}
              variant="white"
              size="large"
              disabled={isLoading}
              icon={
                isLoading ? <LoadingSpinner size="small" color="#6366f1" /> :
                currentStep === totalSteps ? <Ionicons name="checkmark" size={20} color="#6366f1" /> :
                <Ionicons name="arrow-forward" size={20} color="#6366f1" />
              }
              style={[styles.navButton, styles.nextButton]}
            />
          </View>
        </View>

        {/* Login Link */}
        <View style={styles.loginSection}>
          <ThemedText type="body" style={styles.loginText}>
            ¿Ya tienes una cuenta?{' '}
          </ThemedText>
          <ModernButton
            title="Inicia sesión"
            onPress={() => router.push('/login')}
            variant="ghost"
            size="small"
            style={styles.loginButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366f1',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#6366f1',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  backButton: {
    marginRight: 16,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    color: '#ffffff',
    fontSize: 20,
    marginLeft: 8,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepActive: {
    backgroundColor: '#ffffff',
  },
  stepCompleted: {
    backgroundColor: '#10b981',
  },
  stepInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: '600',
  },
  stepNumberActive: {
    color: '#6366f1',
  },
  stepNumberInactive: {
    color: '#ffffff',
  },
  stepLine: {
    width: 60,
    height: 2,
    marginHorizontal: 8,
  },
  stepLineCompleted: {
    backgroundColor: '#10b981',
  },
  stepLineInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  formContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  stepTitle: {
    textAlign: 'center',
    marginBottom: 8,
    color: '#ffffff',
  },
  stepDescription: {
    textAlign: 'center',
    opacity: 0.8,
    marginBottom: 32,
    color: '#ffffff',
  },
  nameRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  halfInput: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 16,
  },
  passwordRequirements: {
    marginTop: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
  },
  requirementsTitle: {
    marginBottom: 12,
    color: '#ffffff',
  },
  requirementsList: {
    gap: 8,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  requirementText: {
    opacity: 0.8,
    color: '#ffffff',
  },
  termsCard: {
    marginTop: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  termsContent: {
    flex: 1,
  },
  termsTitle: {
    marginBottom: 4,
    color: '#ffffff',
  },
  termsText: {
    opacity: 0.8,
    lineHeight: 18,
    color: '#ffffff',
  },
  navigationButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  navButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
  loginSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    opacity: 0.8,
    color: '#ffffff',
  },
  loginButton: {
    marginLeft: 4,
  },
}); 