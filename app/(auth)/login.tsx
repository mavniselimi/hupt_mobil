import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { login } from '@/src/api/auth';
import { AppButton } from '@/src/components/common/AppButton';
import { AppInput } from '@/src/components/common/AppInput';
import { AppScreen } from '@/src/components/common/AppScreen';
import { SectionTitle } from '@/src/components/common/SectionTitle';
import { useAuthStore } from '@/src/store/authStore';
import { getErrorMessage } from '@/src/utils/format';
import { loginSchema, type LoginSchema } from '@/src/utils/validators';

export default function LoginPage() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const { control, handleSubmit, formState: { errors } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: async (data) => {
      await setAuth(data.user, data.token);
      router.replace('/(tabs)/home');
    },
    onError: (error) => {
      Alert.alert('Giriş başarısız', getErrorMessage(error, 'E-posta veya şifre hatalı olabilir.'));
    }
  });

  return (
    <AppScreen>
      <View style={styles.hero}>
        <Text style={styles.badge}>HUPT</Text>
        <SectionTitle title="Tekrar hoş geldin" subtitle="Spring Boot backend'ine bağlı mobil başlangıç paketi." />
      </View>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="E-posta"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            value={value}
            onChangeText={onChange}
            error={errors.email?.message}
            placeholder="ornek@hupt.com"
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="Şifre"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
            placeholder="******"
          />
        )}
      />

      <AppButton title="Giriş Yap" loading={mutation.isPending} onPress={handleSubmit((values) => mutation.mutate(values))} />

      <View style={styles.helpBox}>
        <Text style={styles.helpText}>Backend şu endpoint ile giriş bekliyor: /api/auth/login</Text>
        <Link href="/(auth)/demo-info" style={styles.link}>Demo bilgilerini gör</Link>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 12,
    marginTop: 36
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontWeight: '800',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999
  },
  helpBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 16,
    gap: 8
  },
  helpText: {
    color: '#1E3A8A'
  },
  link: {
    color: '#2563EB',
    fontWeight: '700'
  }
});
