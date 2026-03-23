import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

export function AppButton({
  title,
  onPress,
  loading,
  variant = 'primary',
  disabled
}: {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'danger' && styles.danger,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed
      ]}
    >
      {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.label}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18
  },
  primary: {
    backgroundColor: '#111827'
  },
  secondary: {
    backgroundColor: '#2563EB'
  },
  danger: {
    backgroundColor: '#DC2626'
  },
  disabled: {
    opacity: 0.65
  },
  pressed: {
    opacity: 0.85
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16
  }
});
