import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { EventItem } from '@/src/types/event';
import { formatDateTime } from '@/src/utils/format';

export function EventCard({ event, onPress }: { event: EventItem; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.description} numberOfLines={3}>
        {event.description || 'Açıklama yok.'}
      </Text>
      <View style={styles.metaGroup}>
        <Text style={styles.meta}>📍 {event.location || 'Konum yok'}</Text>
        <Text style={styles.meta}>🕒 {formatDateTime(event.startTime)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A'
  },
  description: {
    color: '#475569',
    lineHeight: 20
  },
  metaGroup: {
    gap: 4
  },
  meta: {
    color: '#334155',
    fontSize: 13
  }
});
