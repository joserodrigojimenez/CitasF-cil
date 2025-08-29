import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
    where
} from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { LoadingSpinner, ModernBadge, ModernButton, ModernCard } from '../../components';
import { auth, db } from '../../firebaseConfig';
import { useThemeColor } from '../../hooks/useThemeColor';

export default function HistoryScreen() {
  const router = useRouter();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, upcoming, past, cancelled
  const [user, setUser] = useState(null);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const cardColor = useThemeColor({}, 'card');

  useEffect(() => {
    // Obtener usuario actual
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      if (user) {
        fetchAppointments();
      } else {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [filter, user]);

  const fetchAppointments = async () => {
    if (!user) {
      console.log('No hay usuario autenticado');
      return;
    }

    try {
      setLoading(true);
      console.log('=== CARGANDO CITAS ===');
      console.log('Usuario ID:', user.uid);
      console.log('Usuario email:', user.email);
      
      let q = query(
        collection(db, 'appointments'),
        where('userId', '==', user.uid),
        orderBy('date', 'desc')
      );

      console.log('Ejecutando query...');
      const querySnapshot = await getDocs(q);
      console.log('Citas encontradas:', querySnapshot.docs.length);
      
      if (querySnapshot.docs.length === 0) {
        console.log('No se encontraron citas en la base de datos');
      }
      
      const data = querySnapshot.docs.map(doc => {
        const docData = doc.data();
        console.log('Documento encontrado:', doc.id, docData);
        
        const processedDoc = {
          id: doc.id,
          ...docData,
          date: docData.date?.toDate() || new Date(),
          createdAt: docData.createdAt?.toDate(),
          updatedAt: docData.updatedAt?.toDate(),
        };
        
        console.log('Documento procesado:', processedDoc);
        return processedDoc;
      });

      console.log('Datos procesados:', data.length, 'citas');

      // Aplicar filtros
      const now = new Date();
      let filteredData = data;

      switch (filter) {
        case 'upcoming':
          filteredData = data.filter(appointment => 
            appointment.date > now && appointment.status !== 'cancelled'
          );
          break;
        case 'past':
          filteredData = data.filter(appointment => 
            appointment.date < now && appointment.status !== 'cancelled'
          );
          break;
        case 'cancelled':
          filteredData = data.filter(appointment => 
            appointment.status === 'cancelled'
          );
          break;
        default:
          filteredData = data;
      }

      console.log('Citas filtradas:', filteredData.length);
      setAppointments(filteredData);
    } catch (error) {
      console.error('Error al obtener citas:', error);
      Alert.alert('Error', 'No se pudieron cargar las citas');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAppointments();
  };

  const cancelAppointment = async (appointmentId) => {
    Alert.alert(
      'Cancelar Cita',
      '¿Estás seguro de que quieres cancelar esta cita?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Sí, Cancelar',
          style: 'destructive',
          onPress: async () => {
            try {
              await updateDoc(doc(db, 'appointments', appointmentId), {
                status: 'cancelled',
                updatedAt: serverTimestamp(),
              });
              
              // Actualizar la lista local
              setAppointments(prev => 
                prev.map(app => 
                  app.id === appointmentId 
                    ? { ...app, status: 'cancelled' }
                    : app
                )
              );
              
              Alert.alert('Éxito', 'Cita cancelada correctamente');
            } catch (error) {
              console.error('Error al cancelar cita:', error);
              Alert.alert('Error', 'No se pudo cancelar la cita');
            }
          },
        },
      ]
    );
  };

  const deleteAppointment = async (appointmentId) => {
    Alert.alert(
      'Eliminar Cita',
      '¿Estás seguro de que quieres eliminar esta cita? Esta acción no se puede deshacer.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Sí, Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'appointments', appointmentId));
              
              // Actualizar la lista local
              setAppointments(prev => 
                prev.filter(app => app.id !== appointmentId)
              );
              
              Alert.alert('Éxito', 'Cita eliminada correctamente');
            } catch (error) {
              console.error('Error al eliminar cita:', error);
              Alert.alert('Error', 'No se pudo eliminar la cita');
            }
          },
        },
      ]
    );
  };

  const getStatusBadge = (appointment) => {
    const now = new Date();
    const isPast = appointment.date < now;
    const isCancelled = appointment.status === 'cancelled';

    if (isCancelled) {
      return <ModernBadge text="Cancelada" variant="error" size="small" />;
    } else if (isPast) {
      return <ModernBadge text="Completada" variant="success" size="small" />;
    } else {
      return <ModernBadge text="Programada" variant="primary" size="small" />;
    }
  };

  const getTimeUntil = (date) => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days} día${days > 1 ? 's' : ''}`;
    if (hours > 0) return `${hours} hora${hours > 1 ? 's' : ''}`;
    if (minutes > 0) return `${minutes} minuto${minutes > 1 ? 's' : ''}`;
    return 'Ahora';
  };

  const renderAppointment = ({ item }) => {
    const isPast = item.date < new Date();
    const isCancelled = item.status === 'cancelled';
    const canCancel = !isPast && !isCancelled;

    return (
      <ModernCard variant="elevated" style={styles.appointmentCard}>
        <View style={styles.appointmentHeader}>
          <View style={styles.appointmentInfo}>
            <Text style={[styles.appointmentDate, { color: textColor }]}>
              {item.date.toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Text>
            <Text style={[styles.appointmentTime, { color: textColor }]}>
              {item.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
          {getStatusBadge(item)}
        </View>

        {item.reason && (
          <Text style={[styles.appointmentReason, { color: textColor }]}>
            {item.reason}
          </Text>
        )}

        {!isPast && !isCancelled && (
          <Text style={[styles.timeUntil, { color: textColor }]}>
            <Ionicons name="time" size={14} color="#6366f1" />
            {' '}En {getTimeUntil(item.date)}
          </Text>
        )}

        <View style={styles.appointmentActions}>
          {canCancel && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => cancelAppointment(item.id)}
            >
              <Ionicons name="close-circle" size={20} color="#ef4444" />
              <Text style={styles.actionButtonText}>Cancelar</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => deleteAppointment(item.id)}
          >
            <Ionicons name="trash" size={20} color="#6b7280" />
            <Text style={styles.actionButtonText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </ModernCard>
    );
  };

  const FilterButton = ({ title, value, icon }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        { backgroundColor: filter === value ? '#6366f1' : cardColor },
      ]}
      onPress={() => setFilter(value)}
    >
      <Ionicons 
        name={icon} 
        size={16} 
        color={filter === value ? 'white' : textColor} 
      />
      <Text style={[
        styles.filterButtonText,
        { color: filter === value ? 'white' : textColor }
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor }]}>
        <Text style={[styles.noUserText, { color: textColor }]}>
          Debes iniciar sesión para ver tu historial
        </Text>
        <ModernButton
          title="Iniciar Sesión"
          onPress={() => router.push('/login')}
          variant="primary"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: textColor }]}>Historial de Citas</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/(tabs)/book')}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Filtros */}
      <View style={styles.filters}>
        <FilterButton title="Todas" value="all" icon="list" />
        <FilterButton title="Próximas" value="upcoming" icon="time" />
        <FilterButton title="Pasadas" value="past" icon="checkmark-circle" />
        <FilterButton title="Canceladas" value="cancelled" icon="close-circle" />
      </View>

      {/* Lista de citas */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <LoadingSpinner size="large" />
          <Text style={[styles.loadingText, { color: textColor }]}>
            Cargando citas...
          </Text>
        </View>
      ) : appointments.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="calendar-outline" size={64} color="#9ca3af" />
          <Text style={[styles.emptyTitle, { color: textColor }]}>
            No hay citas
          </Text>
          <Text style={[styles.emptyText, { color: textColor }]}>
            {filter === 'all' 
              ? 'Aún no tienes citas programadas'
              : `No hay citas ${filter === 'upcoming' ? 'próximas' : 
                  filter === 'past' ? 'pasadas' : 'canceladas'}`
            }
          </Text>
          <View style={styles.emptyButtons}>
            <ModernButton
              title="Recargar"
              onPress={onRefresh}
              variant="outline"
              style={styles.emptyButton}
            />
            {filter === 'all' && (
              <ModernButton
                title="Reservar Primera Cita"
                onPress={() => router.push('/(tabs)/book')}
                variant="primary"
                style={styles.emptyButton}
              />
            )}
          </View>
        </View>
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          renderItem={renderAppointment}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#6366f1']}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#6366f1',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterButtonText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '500',
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
  },
  appointmentCard: {
    marginBottom: 16,
    padding: 16,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentDate: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  appointmentTime: {
    fontSize: 14,
    opacity: 0.8,
  },
  appointmentReason: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  timeUntil: {
    fontSize: 12,
    marginBottom: 12,
    opacity: 0.7,
  },
  appointmentActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  actionButtonText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#6b7280',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 24,
  },
  emptyButtons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  emptyButton: {
    minWidth: 120,
  },
  noUserText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
}); 