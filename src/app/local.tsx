import { Feather } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EditorialFonts, EditorialPalette } from '../constants/editorialTheme';
import {
  completeMissionAndCancelAlert,
  scheduleFiveSecondNotification,
  startMissionWithReminder,
} from '../services/notificationService';

export default function LocalScreen() {
  const router = useRouter();
  const [status, setStatus] = useState('Belum ada aktivitas.');

  // NOTIFIKASI LANGSUNG
  async function sendInstantNotification() {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Notifikasi Lokal',
          body: 'Halo! Notifikasi langsung berhasil dikirim.',
          sound: true,
        },
        trigger: null,
      });

      setStatus('Notifikasi langsung berhasil dikirim.');
      Alert.alert('Berhasil', 'Notifikasi langsung telah dikirim.');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal mengirim notifikasi.');
    }
  }

  // CODELAB 1: JADWAL NOTIFIKASI HARIAN
  async function scheduleDailyNotification() {
    try {
      await scheduleFiveSecondNotification();

      setStatus('Notifikasi harian berhasil dijadwalkan.');
      Alert.alert('Berhasil', 'Notifikasi harian telah dijadwalkan.');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal menjadwalkan notifikasi.');
    }
  }

  // CODELAB 2: JADWALKAN PENGINGAT
  async function scheduleMissionReminder() {
    try {
      await startMissionWithReminder();

      setStatus('Pengingat misi berhasil dijadwalkan.');
      Alert.alert('Berhasil', 'Pengingat 30 menit telah dijadwalkan.');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal menjadwalkan pengingat.');
    }
  }

  // CODELAB 2: BATALKAN PENGINGAT
  async function cancelMissionReminder() {
    try {
      await completeMissionAndCancelAlert();

      setStatus('Proses pembatalan pengingat selesai.');
      Alert.alert('Informasi', 'Proses pembatalan pengingat selesai.');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal membatalkan pengingat.');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace('/')
          }
        >
          <Feather
            name="arrow-left"
            size={18}
            color={EditorialPalette.charcoal}
          />
          <Text style={styles.backText}>Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTag}>LOCAL · CODELAB 01–02</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.headerBlock}>
            <Text style={styles.title}>Local Notifications</Text>
            <Text style={styles.subtitle}>
              Uji coba notifikasi lokal dan pengingat terjadwal.
            </Text>
          </View>

          <View style={styles.statusBox}>
            <View style={styles.statusHeader}>
              <View style={styles.statusDot} />
              <Text style={styles.statusTitle}>STATUS AKTIVITAS</Text>
            </View>
            <Text style={styles.statusValue}>{status}</Text>
          </View>

          <View style={styles.editorialSection}>
            <View style={styles.sectionMetaRow}>
              <Text style={styles.sectionEyebrow}>INSTAN · TRIGGER LANGSUNG</Text>
              <Feather
                name="send"
                size={15}
                color={EditorialPalette.forest}
              />
            </View>
            <Text style={styles.sectionTitle}>Notifikasi Langsung</Text>
            <Text style={styles.description}>
              Mengirim notifikasi saat tombol ditekan.
            </Text>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.82}
              onPress={sendInstantNotification}
            >
              <Feather name="bell" size={16} color={EditorialPalette.white} />
              <Text style={styles.primaryButtonText}>
                Kirim Notifikasi Langsung
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.panel}>
            <View style={styles.sectionMetaRow}>
              <Text style={styles.sectionEyebrow}>CODELAB 01 · HARIAN</Text>
              <Feather
                name="calendar"
                size={15}
                color={EditorialPalette.forest}
              />
            </View>
            <Text style={styles.sectionTitle}>Codelab 1</Text>
            <Text style={styles.description}>
              Menjadwalkan notifikasi yang berulang setiap hari.
            </Text>
            <TouchableOpacity
              style={styles.secondaryForestButton}
              activeOpacity={0.8}
              onPress={scheduleDailyNotification}
            >
              <Feather
                name="repeat"
                size={16}
                color={EditorialPalette.forest}
              />
              <Text style={styles.secondaryForestButtonText}>
                Jadwalkan Notifikasi Harian
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.panel}>
            <View style={styles.sectionMetaRow}>
              <Text style={[styles.sectionEyebrow, styles.eyebrowTerracotta]}>
                CODELAB 02 · PENGINGAT MISI
              </Text>
              <Feather
                name="clock"
                size={15}
                color={EditorialPalette.terracotta}
              />
            </View>
            <Text style={styles.sectionTitle}>Codelab 2</Text>
            <Text style={styles.description}>
              Jadwalkan pengingat selama 30 menit, lalu batalkan sebelum
              berbunyi.
            </Text>

            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.82}
                onPress={scheduleMissionReminder}
              >
                <Feather
                  name="clock"
                  size={16}
                  color={EditorialPalette.white}
                />
                <Text style={styles.primaryButtonText}>
                  Jadwalkan Pengingat
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.terracottaButton}
                activeOpacity={0.82}
                onPress={cancelMissionReminder}
              >
                <Feather
                  name="x-circle"
                  size={16}
                  color={EditorialPalette.white}
                />
                <Text style={styles.terracottaButtonText}>
                  Batalkan Pengingat
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EditorialPalette.ivory,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: EditorialPalette.border,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingRight: 8,
  },
  backText: {
    fontSize: 14,
    fontWeight: '600',
    color: EditorialPalette.charcoal,
  },
  topBarTag: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: EditorialPalette.softGray,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 32,
  },
  container: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  headerBlock: {
    marginBottom: 20,
  },
  title: {
    fontFamily: EditorialFonts.serif,
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    color: EditorialPalette.charcoal,
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: EditorialPalette.softGray,
  },
  statusBox: {
    backgroundColor: EditorialPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: EditorialPalette.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: EditorialPalette.forest,
  },
  statusTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: EditorialPalette.softGray,
  },
  statusValue: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: EditorialPalette.charcoal,
  },
  editorialSection: {
    paddingBottom: 22,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: EditorialPalette.border,
  },
  panel: {
    backgroundColor: EditorialPalette.surface,
    borderWidth: 1,
    borderColor: EditorialPalette.border,
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
  },
  sectionMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: EditorialPalette.forest,
  },
  eyebrowTerracotta: {
    color: EditorialPalette.terracotta,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: EditorialPalette.charcoal,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: EditorialPalette.softGray,
    marginBottom: 16,
  },
  buttonGroup: {
    gap: 10,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: EditorialPalette.forest,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
    minHeight: 48,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: EditorialPalette.white,
    letterSpacing: 0.2,
  },
  secondaryForestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: EditorialPalette.forestTint,
    borderWidth: 1,
    borderColor: '#C5D6CD',
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 10,
    minHeight: 48,
  },
  secondaryForestButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: EditorialPalette.forest,
    letterSpacing: 0.2,
  },
  terracottaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: EditorialPalette.terracotta,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
    minHeight: 48,
  },
  terracottaButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: EditorialPalette.white,
    letterSpacing: 0.2,
  },
});
