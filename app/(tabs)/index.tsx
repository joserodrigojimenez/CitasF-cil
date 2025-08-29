import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import { ModernButton } from '@/components/ModernButton';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  const router = useRouter();
  
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#6366f1', dark: '#1f2937' }}
      headerImage={
        <View style={styles.headerContainer}>
          <Image
            source={require('@/assets/images/partial-react-logo.png')}
            style={styles.reactLogo}
          />
          <View style={styles.headerOverlay}>
            <ThemedText type="title" style={styles.headerTitle}>
              ¡Bienvenido!
            </ThemedText>
            <HelloWave />
          </View>
        </View>
      }>
      
      {/* Hero Section */}
      <ThemedView style={styles.heroSection}>
        <ThemedText type="headline" style={styles.heroTitle}>
          CitasFácil
        </ThemedText>
        <ThemedText type="body" style={styles.heroSubtitle}>
          Gestiona tus citas médicas de manera fácil y rápida
        </ThemedText>
        <View style={styles.buttonContainer}>
          <ModernButton
            title="Reservar Cita"
            onPress={() => router.push('/(tabs)/book')}
            variant="primary"
            size="large"
            icon={<Ionicons name="calendar" size={20} color="#ffffff" />}
            style={styles.primaryButton}
          />
          <ModernButton
            title="Ver Historial"
            onPress={() => router.push('/(tabs)/history')}
            variant="outline"
            size="large"
            icon={<Ionicons name="list" size={20} color="#6366f1" />}
            style={styles.secondaryButton}
          />
        </View>
      </ThemedView>

      {/* Features Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Características Principales
        </ThemedText>
        
        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="calendar" size={24} color="#6366f1" />
            </View>
            <ThemedText type="headline">Reserva Fácil</ThemedText>
          </View>
          <ThemedText type="body" style={styles.featureDescription}>
            Reserva tus citas médicas en segundos con nuestro sistema intuitivo de selección de fecha y hora.
          </ThemedText>
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="notifications" size={24} color="#10b981" />
            </View>
            <ThemedText type="headline">Recordatorios Automáticos</ThemedText>
          </View>
          <ThemedText type="body" style={styles.featureDescription}>
            Recibe notificaciones automáticas 15 minutos antes de tu cita para que nunca te olvides de asistir.
          </ThemedText>
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="list" size={24} color="#8b5cf6" />
            </View>
            <ThemedText type="headline">Historial Completo</ThemedText>
          </View>
          <ThemedText type="body" style={styles.featureDescription}>
            Mantén un registro completo de todas tus citas, con filtros para ver próximas, pasadas o canceladas.
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* Quick Actions */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Acciones Rápidas
        </ThemedText>
        
        <View style={styles.quickActionsGrid}>
          <ThemedView variant="card" style={styles.quickActionCard}>
            <Ionicons name="person-add" size={32} color="#6366f1" />
            <ThemedText type="defaultSemiBold" style={styles.quickActionTitle}>
              Crear Perfil
            </ThemedText>
            <ThemedText type="caption" style={styles.quickActionDesc}>
              Completa tu perfil para empezar
            </ThemedText>
          </ThemedView>

          <ThemedView variant="card" style={styles.quickActionCard}>
            <Ionicons name="people" size={32} color="#8b5cf6" />
            <ThemedText type="defaultSemiBold" style={styles.quickActionTitle}>
              Ver Matches
            </ThemedText>
            <ThemedText type="caption" style={styles.quickActionDesc}>
              Descubre personas compatibles
            </ThemedText>
          </ThemedView>

          <ThemedView variant="card" style={styles.quickActionCard}>
            <Ionicons name="settings" size={32} color="#06b6d4" />
            <ThemedText type="defaultSemiBold" style={styles.quickActionTitle}>
              Configuración
            </ThemedText>
            <ThemedText type="caption" style={styles.quickActionDesc}>
              Personaliza tu experiencia
            </ThemedText>
          </ThemedView>

          <ThemedView variant="card" style={styles.quickActionCard}>
            <Ionicons name="help-circle" size={32} color="#f59e0b" />
            <ThemedText type="defaultSemiBold" style={styles.quickActionTitle}>
              Ayuda
            </ThemedText>
            <ThemedText type="caption" style={styles.quickActionDesc}>
              Soporte y preguntas frecuentes
            </ThemedText>
          </ThemedView>
        </View>
      </ThemedView>

      {/* Stats Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Nuestros Números
        </ThemedText>
        
        <View style={styles.statsContainer}>
          <ThemedView variant="card" style={styles.statCard}>
            <ThemedText type="title" style={styles.statNumber}>10K+</ThemedText>
            <ThemedText type="caption" style={styles.statLabel}>Usuarios Activos</ThemedText>
          </ThemedView>
          
          <ThemedView variant="card" style={styles.statCard}>
            <ThemedText type="title" style={styles.statNumber}>500+</ThemedText>
            <ThemedText type="caption" style={styles.statLabel}>Matches Exitosos</ThemedText>
          </ThemedView>
          
          <ThemedView variant="card" style={styles.statCard}>
            <ThemedText type="title" style={styles.statNumber}>99%</ThemedText>
            <ThemedText type="caption" style={styles.statLabel}>Satisfacción</ThemedText>
          </ThemedView>
        </View>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  headerTitle: {
    color: '#ffffff',
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
    opacity: 0.3,
  },
  heroSection: {
    padding: 24,
    alignItems: 'center',
    gap: 16,
  },
  heroTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    textAlign: 'center',
    opacity: 0.8,
    marginBottom: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  primaryButton: {
    flex: 1,
    minWidth: 140,
  },
  secondaryButton: {
    flex: 1,
    minWidth: 140,
  },
  section: {
    padding: 24,
    gap: 16,
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  featureCard: {
    gap: 12,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureDescription: {
    opacity: 0.8,
    lineHeight: 24,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 20,
    gap: 8,
  },
  quickActionTitle: {
    textAlign: 'center',
  },
  quickActionDesc: {
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  statNumber: {
    color: '#6366f1',
    marginBottom: 4,
  },
  statLabel: {
    textAlign: 'center',
  },
});
