import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Platform, StyleSheet, View } from 'react-native';

import { ModernButton } from '@/components/ModernButton';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#8b5cf6', dark: '#1f2937' }}
      headerImage={
        <View style={styles.headerContainer}>
          <IconSymbol
            size={310}
            color="#ffffff"
            name="chevron.left.forwardslash.chevron.right"
            style={styles.headerImage}
          />
          <View style={styles.headerOverlay}>
            <ThemedText type="title" style={styles.headerTitle}>
              Explorar
            </ThemedText>
            <ThemedText type="body" style={styles.headerSubtitle}>
              Descubre todas las funcionalidades
            </ThemedText>
          </View>
        </View>
      }>
      
      {/* Introduction Section */}
      <ThemedView style={styles.introSection}>
        <ThemedText type="headline" style={styles.introTitle}>
          Características Avanzadas
        </ThemedText>
        <ThemedText type="body" style={styles.introDescription}>
          Esta aplicación incluye código de ejemplo y funcionalidades avanzadas para ayudarte a crear la mejor experiencia de citas.
        </ThemedText>
      </ThemedView>

      {/* Features Grid */}
      <ThemedView style={styles.featuresSection}>
        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureIconContainer}>
            <Ionicons name="code-slash" size={32} color="#6366f1" />
          </View>
          <ThemedText type="headline" style={styles.featureTitle}>
            Enrutamiento Basado en Archivos
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            Esta aplicación tiene dos pantallas principales: <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> y <ThemedText type="defaultSemiBold">app/(tabs)/explore.tsx</ThemedText>
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            El archivo de diseño en <ThemedText type="defaultSemiBold">app/(tabs)/_layout.tsx</ThemedText> configura el navegador de pestañas.
          </ThemedText>
          <ModernButton
            title="Aprender más"
            onPress={() => {}}
            variant="outline"
            size="small"
            icon={<Ionicons name="open-outline" size={16} color="#6366f1" />}
            style={styles.learnMoreButton}
          />
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureIconContainer}>
            <Ionicons name="phone-portrait" size={32} color="#8b5cf6" />
          </View>
          <ThemedText type="headline" style={styles.featureTitle}>
            Soporte Multiplataforma
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            Puedes abrir este proyecto en Android, iOS y web. Para abrir la versión web, presiona <ThemedText type="defaultSemiBold">w</ThemedText> en la terminal.
          </ThemedText>
          <View style={styles.platformIcons}>
            <Ionicons name="logo-android" size={24} color="#10b981" />
            <Ionicons name="logo-apple" size={24} color="#6b7280" />
            <Ionicons name="globe" size={24} color="#06b6d4" />
          </View>
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureIconContainer}>
            <Ionicons name="images" size={32} color="#06b6d4" />
          </View>
          <ThemedText type="headline" style={styles.featureTitle}>
            Optimización de Imágenes
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            Para imágenes estáticas, puedes usar los sufijos <ThemedText type="defaultSemiBold">@2x</ThemedText> y <ThemedText type="defaultSemiBold">@3x</ThemedText> para proporcionar archivos para diferentes densidades de pantalla.
          </ThemedText>
          <Image 
            source={require('@/assets/images/react-logo.png')} 
            style={styles.demoImage} 
          />
          <ModernButton
            title="Ver documentación"
            onPress={() => {}}
            variant="ghost"
            size="small"
            icon={<Ionicons name="document-text" size={16} color="#06b6d4" />}
            style={styles.learnMoreButton}
          />
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureIconContainer}>
            <Ionicons name="text" size={32} color="#f59e0b" />
          </View>
          <ThemedText type="headline" style={styles.featureTitle}>
            Fuentes Personalizadas
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            Abre <ThemedText type="defaultSemiBold">app/_layout.tsx</ThemedText> para ver cómo cargar fuentes personalizadas como esta.
          </ThemedText>
          <ThemedText style={{ fontFamily: 'SpaceMono', fontSize: 16, marginTop: 8 }}>
            Esta es una fuente personalizada SpaceMono
          </ThemedText>
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureIconContainer}>
            <Ionicons name="contrast" size={32} color="#ef4444" />
          </View>
          <ThemedText type="headline" style={styles.featureTitle}>
            Modo Claro y Oscuro
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            Esta plantilla tiene soporte para modo claro y oscuro. El hook <ThemedText type="defaultSemiBold">useColorScheme()</ThemedText> te permite inspeccionar el esquema de color actual del usuario.
          </ThemedText>
          <View style={styles.themePreview}>
            <View style={[styles.themeCircle, { backgroundColor: '#ffffff', borderColor: '#e5e7eb' }]} />
            <View style={[styles.themeCircle, { backgroundColor: '#1f2937' }]} />
          </View>
        </ThemedView>

        <ThemedView variant="card" style={styles.featureCard}>
          <View style={styles.featureIconContainer}>
            <Ionicons name="flash" size={32} color="#10b981" />
          </View>
          <ThemedText type="headline" style={styles.featureTitle}>
            Animaciones Avanzadas
          </ThemedText>
          <ThemedText type="body" style={styles.featureDescription}>
            Esta plantilla incluye ejemplos de componentes animados. El componente <ThemedText type="defaultSemiBold">components/HelloWave.tsx</ThemedText> usa la poderosa biblioteca <ThemedText type="defaultSemiBold">react-native-reanimated</ThemedText>.
          </ThemedText>
          {Platform.select({
            ios: (
              <ThemedText type="body" style={styles.featureDescription}>
                El componente <ThemedText type="defaultSemiBold">components/ParallaxScrollView.tsx</ThemedText> proporciona un efecto parallax para la imagen del encabezado.
              </ThemedText>
            ),
          })}
        </ThemedView>
      </ThemedView>

      {/* Call to Action */}
      <ThemedView style={styles.ctaSection}>
        <ThemedText type="subtitle" style={styles.ctaTitle}>
          ¿Listo para empezar?
        </ThemedText>
        <ThemedText type="body" style={styles.ctaDescription}>
          Explora todas las funcionalidades y comienza a construir tu aplicación de citas perfecta.
        </ThemedText>
        <View style={styles.ctaButtons}>
          <ModernButton
            title="Comenzar Proyecto"
            onPress={() => {}}
            variant="primary"
            size="large"
            icon={<Ionicons name="rocket" size={20} color="#ffffff" />}
            style={styles.ctaPrimaryButton}
          />
          <ModernButton
            title="Ver Documentación"
            onPress={() => {}}
            variant="outline"
            size="large"
            icon={<Ionicons name="book" size={20} color="#6366f1" />}
            style={styles.ctaSecondaryButton}
          />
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
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
  },
  headerTitle: {
    color: '#ffffff',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#ffffff',
    opacity: 0.9,
  },
  headerImage: {
    color: '#ffffff',
    bottom: -90,
    left: -35,
    position: 'absolute',
    opacity: 0.3,
  },
  introSection: {
    padding: 24,
    alignItems: 'center',
    gap: 16,
  },
  introTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  introDescription: {
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
  },
  featuresSection: {
    padding: 24,
    gap: 20,
  },
  featureCard: {
    gap: 16,
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  featureTitle: {
    marginBottom: 8,
  },
  featureDescription: {
    opacity: 0.8,
    lineHeight: 24,
    marginBottom: 8,
  },
  learnMoreButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  platformIcons: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  demoImage: {
    alignSelf: 'center',
    marginTop: 8,
  },
  themePreview: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  themeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
  },
  ctaSection: {
    padding: 24,
    alignItems: 'center',
    gap: 16,
    marginTop: 16,
  },
  ctaTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  ctaDescription: {
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
    marginBottom: 24,
  },
  ctaButtons: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  ctaPrimaryButton: {
    flex: 1,
    minWidth: 160,
  },
  ctaSecondaryButton: {
    flex: 1,
    minWidth: 160,
  },
});
