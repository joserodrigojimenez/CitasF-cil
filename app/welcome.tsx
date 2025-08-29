import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, StyleSheet, View } from 'react-native';

import { ModernButton } from '@/components/ModernButton';
import { ThemedText } from '@/components/ThemedText';

const { width: screenWidth } = Dimensions.get('window');

const onboardingData = [
  {
    id: '1',
    title: 'Gestiona tus citas',
    description: 'Organiza y programa todas tus citas de manera inteligente y eficiente.',
    icon: 'calendar',
    color: '#ffffff',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    title: 'Recordatorios automáticos',
    description: 'Recibe notificaciones y recordatorios para nunca perder una cita importante.',
    icon: 'notifications',
    color: '#ffffff',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
  },
  {
    id: '3',
    title: 'Sincronización completa',
    description: 'Mantén todas tus citas sincronizadas en todos tus dispositivos.',
    icon: 'sync',
    color: '#ffffff',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop'
  }
];

export default function WelcomeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    } else {
      router.push('/login');
    }
  };

  const handleSkip = () => {
    router.push('/login');
  };

  const renderOnboardingItem = ({ item, index }: { item: typeof onboardingData[0]; index: number }) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.slideImage}
        />
        <View style={styles.iconContainer}>
          <Ionicons name={item.icon as any} size={48} color={item.color} />
        </View>
      </View>

      <View style={styles.contentContainer}>
        <ThemedText type="title" style={styles.slideTitle}>
          {item.title}
        </ThemedText>
        <ThemedText type="body" style={styles.slideDescription}>
          {item.description}
        </ThemedText>
      </View>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      {onboardingData.map((_, index) => (
        <View
          key={index}
          style={[
            styles.paginationDot,
            index === currentIndex ? styles.paginationDotActive : styles.paginationDotInactive
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={styles.backgroundGradient} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="calendar" size={32} color="#ffffff" />
          <ThemedText type="title" style={styles.appName}>
            CitasFácil
          </ThemedText>
        </View>
        
        <ModernButton
          title="Saltar"
          onPress={handleSkip}
          variant="ghost"
          size="small"
          style={styles.skipButton}
        />
      </View>

      {/* Onboarding Slides */}
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderOnboardingItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
          setCurrentIndex(index);
        }}
        style={styles.slidesContainer}
      />

      {/* Pagination */}
      {renderPagination()}

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <View style={styles.buttonRow}>
          {currentIndex > 0 && (
            <ModernButton
              title="Anterior"
              onPress={() => {
                const prevIndex = currentIndex - 1;
                setCurrentIndex(prevIndex);
                flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
              }}
              variant="outline"
              size="large"
              icon={<Ionicons name="arrow-back" size={20} color="#ffffff" />}
              style={styles.navButton}
            />
          )}
          
          <ModernButton
            title={currentIndex === onboardingData.length - 1 ? "Comenzar" : "Siguiente"}
            onPress={handleNext}
            variant="white"
            size="large"
            icon={
              currentIndex === onboardingData.length - 1 ? 
              <Ionicons name="rocket" size={20} color="#6366f1" /> :
              <Ionicons name="arrow-forward" size={20} color="#6366f1" />
            }
            style={[styles.navButton, styles.nextButton]}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <ThemedText type="subtitle" style={styles.quickActionsTitle}>
            ¿Ya tienes una cuenta?
          </ThemedText>
          
          <View style={styles.actionButtons}>
            <ModernButton
              title="Iniciar Sesión"
              onPress={() => router.push('/login')}
              variant="outline"
              size="medium"
              icon={<Ionicons name="log-in" size={18} color="#ffffff" />}
              style={styles.actionButton}
            />
            
            <ModernButton
              title="Registrarse"
              onPress={() => router.push('/register')}
              variant="white"
              size="medium"
              icon={<Ionicons name="person-add" size={18} color="#6366f1" />}
              style={styles.actionButton}
            />
          </View>
        </View>
      </View>
    </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    color: '#ffffff',
    fontSize: 24,
    marginLeft: 12,
  },
  skipButton: {
    alignSelf: 'flex-end',
  },
  slidesContainer: {
    flex: 1,
  },
  slide: {
    width: screenWidth,
    paddingHorizontal: 24,
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 40,
  },
  slideImage: {
    width: screenWidth - 48,
    height: 300,
    borderRadius: 20,
  },
  iconContainer: {
    position: 'absolute',
    bottom: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  slideTitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#ffffff',
  },
  slideDescription: {
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
    color: '#ffffff',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#ffffff',
    width: 24,
  },
  paginationDotInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  actionContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  navButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
  quickActions: {
    alignItems: 'center',
    marginBottom: 32,
  },
  quickActionsTitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#ffffff',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
}); 