import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { LoadingSpinner, ModernButton, ModernCard, ModernInput } from '../../components';
import { auth, db } from '../../firebaseConfig';
import { useThemeColor } from '../../hooks/useThemeColor';

// Configurar notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function BookAppointment() {
  const router = useRouter();
  // Estado para fecha y hora como strings (para inputs de texto)
  const [dateString, setDateString] = useState('');
  const [timeString, setTimeString] = useState('');
  const [date, setDate] = useState(new Date());
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const cardColor = useThemeColor({}, 'card');

  useEffect(() => {
    // Obtener usuario actual
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    // Solicitar permisos de notificación
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permisos', 'Necesitamos permisos para enviar notificaciones');
      }
    })();
  }, []);



       // Funciones para manejar inputs de texto
  const handleDateStringChange = (text) => {
    setDateString(text);
    console.log('Fecha ingresada:', text);
    
    // Validar formato de fecha (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (dateRegex.test(text)) {
      try {
        const [year, month, day] = text.split('-').map(Number);
        const newDate = new Date(date);
        newDate.setFullYear(year, month - 1, day);
        setDate(newDate);
        console.log('Fecha válida establecida:', newDate);
      } catch (error) {
        console.error('Error al procesar fecha:', error);
      }
    }
  };

  const handleTimeStringChange = (text) => {
    setTimeString(text);
    console.log('Hora ingresada:', text);
    
    // Validar formato de hora (HH:MM)
    const timeRegex = /^\d{2}:\d{2}$/;
    if (timeRegex.test(text)) {
      try {
        const [hours, minutes] = text.split(':').map(Number);
        if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
          const newDate = new Date(date);
          newDate.setHours(hours, minutes);
          setDate(newDate);
          console.log('Hora válida establecida:', newDate);
        }
      } catch (error) {
        console.error('Error al procesar hora:', error);
      }
    }
  };

  // Función para validar si una fecha es válida
  const isValidDate = (date) => {
    return date instanceof Date && !isNaN(date.getTime());
  };

  // Función para obtener fecha en formato ISO de forma segura
  const getSafeDateString = (date) => {
    try {
      if (!isValidDate(date)) {
        console.warn('Fecha inválida detectada, usando fecha actual');
        return new Date().toISOString().split('T')[0];
      }
      return date.toISOString().split('T')[0];
    } catch (error) {
      console.error('Error al convertir fecha:', error);
      // Fallback: usar fecha actual
      return new Date().toISOString().split('T')[0];
    }
  };

  // Función para obtener hora en formato HH:MM de forma segura
  const getSafeTimeString = (date) => {
    try {
      if (!isValidDate(date)) {
        console.warn('Fecha inválida detectada, usando hora actual');
        const now = new Date();
        return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      }
      return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    } catch (error) {
      console.error('Error al convertir hora:', error);
      // Fallback: usar hora actual
      const now = new Date();
      return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    }
  };

  const scheduleNotification = async (appointmentDate, appointmentReason) => {
    try {
      // Programar notificación 15 minutos antes
      const trigger = new Date(appointmentDate.getTime() - 15 * 60 * 1000);
      
      // Solo programar si la fecha es futura
      if (trigger > new Date()) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Recordatorio de Cita',
            body: `Tienes una cita en 15 minutos: ${appointmentReason || 'Sin motivo especificado'}`,
            data: { appointmentId: Date.now().toString() },
          },
          trigger,
        });
        console.log('Notificación programada para:', trigger);
      }
    } catch (error) {
      console.error('Error al programar notificación:', error);
    }
  };

     const handleBook = async () => {
     console.log('=== INICIANDO RESERVA DE CITA ===');
     console.log('Usuario:', user?.email);
     console.log('Usuario ID:', user?.uid);
     console.log('Fecha seleccionada:', date);
     console.log('Fecha ISO:', date.toISOString());
     console.log('Motivo:', reason);
     
     if (!user) {
       console.log('Error: Usuario no autenticado');
       Alert.alert('Error', 'Debes iniciar sesión para reservar una cita');
       return;
     }

     if (!reason.trim()) {
       console.log('Error: Motivo vacío');
       Alert.alert('Error', 'Por favor ingresa un motivo para la cita');
       return;
     }

           if (!dateString || !timeString) {
        console.log('Error: Fecha u hora vacías');
        Alert.alert('Error', 'Por favor ingresa fecha y hora válidas');
        return;
      }

      // Validar que la fecha sea futura
      if (date <= new Date()) {
        console.log('Error: Fecha pasada');
        Alert.alert('Error', 'La fecha y hora deben ser futuras');
        return;
      }

     setLoading(true);
     console.log('Guardando cita en Firebase...');

     try {
       // Guardar cita en Firestore
       const appointmentData = {
         userId: user.uid,
         userEmail: user.email,
         date: date,
         reason: reason.trim(),
         status: 'scheduled',
         createdAt: serverTimestamp(),
         updatedAt: serverTimestamp(),
       };

       console.log('Datos de la cita a guardar:', appointmentData);
       console.log('Conectando a Firebase...');
       
       const docRef = await addDoc(collection(db, 'appointments'), appointmentData);
       console.log('✅ Cita guardada exitosamente con ID:', docRef.id);
       
       // Programar notificación
       console.log('Programando notificación...');
       await scheduleNotification(date, reason);

       console.log('✅ Reserva completada exitosamente');
       Alert.alert(
         '¡Cita Reservada!',
         `Tu cita ha sido reservada para el ${date.toLocaleDateString()} a las ${date.toLocaleTimeString()}`,
         [
           {
             text: 'Ver Historial',
             onPress: () => router.push('/(tabs)/history'),
           },
           {
             text: 'OK',
             style: 'default',
           },
         ]
       );

               // Limpiar formulario
        setReason('');
        setDateString('');
        setTimeString('');
        setDate(new Date());
       console.log('Formulario limpiado');
     } catch (error) {
       console.error('❌ Error al reservar cita:', error);
       console.error('Detalles del error:', error.message);
       console.error('Stack trace:', error.stack);
       Alert.alert('Error', 'No se pudo reservar la cita. Inténtalo de nuevo.');
     } finally {
       setLoading(false);
       console.log('Estado de carga reseteado');
     }
   };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor }]}>
        <LoadingSpinner size="large" />
        <Text style={[styles.loadingText, { color: textColor }]}>
          Reservando tu cita...
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: textColor }]}>Reservar Cita</Text>
        </View>

        <ModernCard variant="elevated" style={styles.card}>
          {/* Selector de Fecha */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Fecha y Hora
            </Text>
                         <Text style={[styles.helpText, { color: textColor }]}>
               Escribe la fecha (YYYY-MM-DD) y hora (HH:MM) manualmente
             </Text>
            
                         {/* Selector de Fecha y Hora - Funciona en Web y Móvil */}
                           <View style={styles.dateTimeContainer}>
                {/* Input de Fecha */}
                <View style={[styles.dateButton, { backgroundColor: cardColor }]}>
                  <Ionicons name="calendar" size={20} color="#6366f1" />
                  <TextInput
                    placeholder="YYYY-MM-DD"
                    value={dateString}
                    onChangeText={handleDateStringChange}
                    style={[styles.textInput, { color: textColor }]}
                    keyboardType="numeric"
                    maxLength={10}
                  />
                </View>

                {/* Input de Hora */}
                <View style={[styles.dateButton, { backgroundColor: cardColor }]}>
                  <Ionicons name="time" size={20} color="#6366f1" />
                  <TextInput
                    placeholder="HH:MM"
                    value={timeString}
                    onChangeText={handleTimeStringChange}
                    style={[styles.textInput, { color: textColor }]}
                    keyboardType="numeric"
                    maxLength={5}
                  />
                </View>
              </View>

                                       <TouchableOpacity
                style={[styles.resetButton, { backgroundColor: cardColor }]}
                onPress={() => {
                  setDateString('');
                  setTimeString('');
                  setDate(new Date());
                }}
              >
               <Ionicons name="refresh" size={16} color="#6366f1" />
               <Text style={[styles.resetButtonText, { color: textColor }]}>
                 Limpiar
               </Text>
             </TouchableOpacity>

            
          </View>

          {/* Campo de Motivo */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Motivo de la Cita
            </Text>
            <ModernInput
              label="Describe el motivo de tu cita"
              value={reason}
              onChangeText={setReason}
              placeholder="Ej: Consulta médica, revisión, tratamiento..."
              multiline
              numberOfLines={4}
              style={styles.reasonInput}
            />
          </View>

          {/* Información de la Cita */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Resumen de la Cita
            </Text>
            <View style={[styles.summaryCard, { backgroundColor: cardColor }]}>
              <View style={styles.summaryRow}>
                <Ionicons name="calendar" size={16} color="#6366f1" />
                <Text style={[styles.summaryText, { color: textColor }]}>
                  {date.toLocaleDateString('es-ES', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Ionicons name="time" size={16} color="#6366f1" />
                <Text style={[styles.summaryText, { color: textColor }]}>
                  {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </View>
              {reason && (
                <View style={styles.summaryRow}>
                  <Ionicons name="document-text" size={16} color="#6366f1" />
                  <Text style={[styles.summaryText, { color: textColor }]}>
                    {reason}
                  </Text>
                </View>
              )}
            </View>
          </View>

                     {/* Botón de Reserva */}
           <ModernButton
             title={loading ? "Reservando..." : "Reservar Cita"}
             onPress={handleBook}
             variant="primary"
             size="large"
             style={styles.bookButton}
             disabled={loading || !reason.trim() || !dateString || !timeString}
           />

           {(!reason.trim() || !dateString || !timeString) && (
             <Text style={[styles.errorText, { color: '#ef4444' }]}>
               {!reason.trim() ? 'Por favor ingresa un motivo' : 'Por favor ingresa fecha y hora'}
             </Text>
           )}

          <Text style={[styles.note, { color: textColor }]}>
            Recibirás una notificación 15 minutos antes de tu cita
          </Text>
        </ModernCard>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  card: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  helpText: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  dateButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
     dateButtonText: {
     marginLeft: 8,
     fontSize: 16,
     fontWeight: '500',
   },
   dateButtonInner: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
     paddingVertical: 8,
   },
     textInput: {
     flex: 1,
     marginLeft: 8,
     fontSize: 16,
     fontWeight: '500',
     border: 'none',
     backgroundColor: 'transparent',
     padding: 8,
   },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginTop: 8,
    alignSelf: 'center',
  },
  resetButtonText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '500',
  },
  reasonInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  summaryCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryText: {
    marginLeft: 8,
    fontSize: 14,
    flex: 1,
  },
  bookButton: {
    marginTop: 8,
  },
  note: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 16,
    opacity: 0.7,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
}); 