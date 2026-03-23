import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export function LoadingView({ label = 'Yükleniyor...' }: { label?: string }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export function EmptyView({ label = 'Veri bulunamadı.' }: { label?: string }) {
  return (
    <View style={styles.center}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export function ErrorView({ label = 'Bir hata oluştu.' }: { label?: string }) {
  return (
    <View style={styles.center}>
      <Text style={styles.error}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12
  },
  label: {
    color: '#475569',
    fontSize: 15,
    textAlign: 'center'
  },
  error: {
    color: '#B91C1C',
    fontSize: 15,
    textAlign: 'center'
  }
});
