import { StyleSheet, Text, View } from 'react-native';
import type { SessionItem } from '@/src/types/session';
import { formatDateTime } from '@/src/utils/format';

export function SessionCard({ session }: { session: SessionItem }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{session.title}</Text>
      <Text style={styles.meta}>🎤 {session.speaker || 'Konuşmacı bilgisi yok'}</Text>
      <Text style={styles.meta}>🕒 {formatDateTime(session.startTime)}</Text>
      <Text style={styles.meta}>✅ Yoklama: {session.attendanceEnabled ? 'Açık' : 'Kapalı'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A'
  },
  meta: {
    color: '#475569'
  }
});
