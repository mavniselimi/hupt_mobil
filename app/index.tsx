import { Redirect } from 'expo-router';
import { LoadingView } from '@/src/components/common/StateView';
import { AppScreen } from '@/src/components/common/AppScreen';
import { useAuthStore } from '@/src/store/authStore';

export default function IndexPage() {
  const token = useAuthStore((state) => state.token);
  const hydrated = useAuthStore((state) => state.hydrated);

  if (!hydrated) {
    return (
      <AppScreen>
        <LoadingView label="Uygulama hazırlanıyor..." />
      </AppScreen>
    );
  }

  return <Redirect href={token ? '/(tabs)/home' : '/(auth)/login'} />;
}
