import { router } from 'expo-router';
import { Alert, Text } from 'react-native';
import { AppButton } from '@/src/components/common/AppButton';
import { AppScreen } from '@/src/components/common/AppScreen';
import { InfoCard } from '@/src/components/common/InfoCard';
import { SectionTitle } from '@/src/components/common/SectionTitle';
import { LoadingView } from '@/src/components/common/StateView';
import { useCurrentUser } from '@/src/hooks/useCurrentUser';
import { useMyRegisteredEvents } from '@/src/hooks/useEvents';
import { useAuthStore } from '@/src/store/authStore';

export default function ProfilePage() {
  const logout = useAuthStore((state) => state.logout);
  const userQuery = useCurrentUser();
  const myEventsQuery = useMyRegisteredEvents();

  const onLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <AppScreen>
      <SectionTitle title="Profil" subtitle="/api/auth/me ve /api/events/me/registered" />

      <InfoCard title="Kullanıcı Bilgileri">
        {userQuery.isLoading ? <LoadingView /> : null}
        <Text>ID: {userQuery.data?.id ?? '-'}</Text>
        <Text>Kullanıcı adı: {userQuery.data?.username ?? '-'}</Text>
        <Text>E-posta: {userQuery.data?.email ?? '-'}</Text>
        <Text>Rol: {userQuery.data?.role ?? '-'}</Text>
      </InfoCard>

      <InfoCard title="Kayıtlı Etkinliklerim">
        {myEventsQuery.isLoading ? <LoadingView /> : null}
        {myEventsQuery.data?.map((event) => (
          <Text key={event.id}>• {event.title}</Text>
        ))}
        {!myEventsQuery.isLoading && (myEventsQuery.data?.length ?? 0) === 0 ? <Text>Kayıtlı etkinlik yok.</Text> : null}
      </InfoCard>

      <AppButton title="Çıkış Yap" variant="danger" onPress={() => Alert.alert('Onay', 'Çıkış yapılsın mı?', [
        { text: 'İptal', style: 'cancel' },
        { text: 'Çıkış Yap', style: 'destructive', onPress: onLogout }
      ])} />
    </AppScreen>
  );
}
