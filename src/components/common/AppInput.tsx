import { ForwardedRef, forwardRef } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export const AppInput = forwardRef(function AppInput(
  {
    label,
    error,
    ...props
  }: {
    label: string;
    error?: string;
  } & React.ComponentProps<typeof TextInput>,
  ref: ForwardedRef<TextInput>
) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput ref={ref} placeholderTextColor="#94A3B8" style={styles.input} {...props} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    gap: 8
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A'
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0F172A'
  },
  error: {
    color: '#DC2626',
    fontSize: 13
  }
});
