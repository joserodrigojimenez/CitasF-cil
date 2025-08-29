import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, View } from 'react-native';

import { ModernButton } from '@/components/ModernButton';
import { ModernCard } from '@/components/ModernCard';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { auth, db } from '../../firebaseConfig';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  phone: string;
  createdAt: any;
}

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data() as UserData);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      } else {
        // Usuario no autenticado, redirigir al login
        router.replace('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert('Sesión cerrada', 'Has cerrado sesión correctamente');
      router.replace('/login');
    } catch (error) {
      Alert.alert('Error', 'Error al cerrar sesión');
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText type="body">Cargando perfil...</ThemedText>
      </ThemedView>
    );
  }

  if (!userData) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText type="body">No se encontraron datos del usuario</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <ThemedView style={styles.header}>
        <View style={styles.profileImageContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face' }}
            style={styles.profileImage}
          />
          <View style={styles.onlineIndicator} />
        </View>

        <View style={styles.profileInfo}>
          <ThemedText type="title" style={styles.profileName}>
            {userData.firstName} {userData.lastName}
          </ThemedText>
          <ThemedText type="body" style={styles.profileEmail}>
            <Ionicons name="mail" size={16} color="#6366f1" />
            {' '}{userData.email}
          </ThemedText>
          <ThemedText type="caption" style={styles.profileStatus}>
            Usuario registrado en Firebase
          </ThemedText>
        </View>

        <ModernButton
          title={isEditing ? "Guardar" : "Editar"}
          onPress={() => setIsEditing(!isEditing)}
          variant={isEditing ? "primary" : "outline"}
          size="small"
          icon={<Ionicons name={isEditing ? "checkmark" : "create"} size={16} color={isEditing ? "#ffffff" : "#6366f1"} />}
          style={styles.editButton}
        />
      </ThemedView>

      {/* Stats Section */}
      <ThemedView style={styles.statsSection}>
        <ModernCard variant="elevated" style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ThemedText type="headline" style={styles.statNumber}>156</ThemedText>
              <ThemedText type="caption" style={styles.statLabel}>Vistas</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText type="headline" style={styles.statNumber}>23</ThemedText>
              <ThemedText type="caption" style={styles.statLabel}>Likes</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText type="headline" style={styles.statNumber}>8</ThemedText>
              <ThemedText type="caption" style={styles.statLabel}>Matches</ThemedText>
            </View>
          </View>
        </ModernCard>
      </ThemedView>

      {/* User Data Section */}
      <ThemedView style={styles.dataSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Información Personal
        </ThemedText>

        <ModernCard variant="default" style={styles.dataCard}>
          <View style={styles.dataRow}>
            <Ionicons name="person" size={20} color="#6366f1" />
            <View style={styles.dataContent}>
              <ThemedText type="caption" style={styles.dataLabel}>Nombre completo</ThemedText>
              <ThemedText type="body" style={styles.dataValue}>
                {userData.firstName} {userData.lastName}
              </ThemedText>
            </View>
          </View>

          <View style={styles.dataRow}>
            <Ionicons name="mail" size={20} color="#6366f1" />
            <View style={styles.dataContent}>
              <ThemedText type="caption" style={styles.dataLabel}>Correo electrónico</ThemedText>
              <ThemedText type="body" style={styles.dataValue}>{userData.email}</ThemedText>
            </View>
          </View>

          <View style={styles.dataRow}>
            <Ionicons name="calendar" size={20} color="#6366f1" />
            <View style={styles.dataContent}>
              <ThemedText type="caption" style={styles.dataLabel}>Fecha de nacimiento</ThemedText>
              <ThemedText type="body" style={styles.dataValue}>{userData.birthDate}</ThemedText>
            </View>
          </View>

          <View style={styles.dataRow}>
            <Ionicons name="call" size={20} color="#6366f1" />
            <View style={styles.dataContent}>
              <ThemedText type="caption" style={styles.dataLabel}>Teléfono</ThemedText>
              <ThemedText type="body" style={styles.dataValue}>{userData.phone}</ThemedText>
            </View>
          </View>

          <View style={styles.dataRow}>
            <Ionicons name="time" size={20} color="#6366f1" />
            <View style={styles.dataContent}>
              <ThemedText type="caption" style={styles.dataLabel}>Fecha de registro</ThemedText>
              <ThemedText type="body" style={styles.dataValue}>
                {userData.createdAt?.toDate?.()?.toLocaleDateString() || 'Fecha no disponible'}
              </ThemedText>
            </View>
          </View>
        </ModernCard>
      </ThemedView>

      {/* Actions Section */}
      <ThemedView style={styles.actionsSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Acciones
        </ThemedText>

        <View style={styles.actionButtons}>
          <ModernButton
            title="Configuración"
            onPress={() => Alert.alert('Configuración', 'Función en desarrollo')}
            variant="outline"
            size="medium"
            icon={<Ionicons name="settings" size={18} color="#6366f1" />}
            style={styles.actionButton}
          />

          <ModernButton
            title="Privacidad"
            onPress={() => Alert.alert('Privacidad', 'Función en desarrollo')}
            variant="outline"
            size="medium"
            icon={<Ionicons name="shield" size={18} color="#6366f1" />}
            style={styles.actionButton}
          />

          <ModernButton
            title="Ayuda"
            onPress={() => Alert.alert('Ayuda', 'Función en desarrollo')}
            variant="outline"
            size="medium"
            icon={<Ionicons name="help-circle" size={18} color="#6366f1" />}
            style={styles.actionButton}
          />

          <ModernButton
            title="Cerrar Sesión"
            onPress={handleLogout}
            variant="primary"
            size="medium"
            icon={<Ionicons name="log-out" size={18} color="#ffffff" />}
            style={styles.actionButton}
          />
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginBottom: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10b981',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    marginBottom: 4,
  },
  profileEmail: {
    marginBottom: 4,
  },
  profileStatus: {
    opacity: 0.7,
  },
  editButton: {
    alignSelf: 'flex-start',
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statsCard: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#6366f1',
    marginBottom: 4,
  },
  statLabel: {
    opacity: 0.7,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e5e7eb',
  },
  dataSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  dataCard: {
    padding: 16,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  dataContent: {
    marginLeft: 12,
    flex: 1,
  },
  dataLabel: {
    opacity: 0.7,
    marginBottom: 2,
  },
  dataValue: {
    fontWeight: '500',
  },
  actionsSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    marginBottom: 8,
  },
}); 