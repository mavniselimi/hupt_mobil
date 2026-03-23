import { router } from 'expo-router';
import { Alert } from 'react-native';
import { AppScreen } from '@/src/components/common/AppScreen';
import { SectionTitle } from '@/src/components/common/SectionTitle';
import { EmptyView, ErrorView, LoadingView } from '@/src/components/common/StateView';
import { EventCard } from '@/src/components/cards/EventCard';
import { useEvents, useRegisterEvent } from '@/src/hooks/useEvents';
import { getErrorMessage } from '@/src/utils/format';

export default function EventsPage() {
  const eventsQuery = useEvents();
  const registerMutation = useRegisterEvent();

  return (
    <AppScreen>
      <SectionTitle title="Etkinlikler" subtitle="/api/events ve /api/events/{id}/register/me uçlarına bağlı" />

      {eventsQuery.isLoading ? <LoadingView /> : null}
      {eventsQuery.isError ? <ErrorView label="Etkinlik listesi alınamadı." /> : null}
      {!eventsQuery.isLoading && !eventsQuery.isError && (eventsQuery.data?.length ?? 0) === 0 ? <EmptyView label="Henüz etkinlik yok." /> : null}

      {eventsQuery.data?.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onPress={() => {
            Alert.alert(event.title, 'Detaya git veya doğrudan kaydol.', [
              {
                text: 'Detay',
                onPress: () => router.push(`/details/${event.id}`)
              },
              {
                text: 'Kaydol',
                onPress: () =>
                  registerMutation.mutate(event.id, {
                    onSuccess: () => Alert.alert('Tamam', 'Etkinliğe kayıt isteği gönderildi.'),
                    onError: (error) => Alert.alert('Hata', getErrorMessage(error))
                  })
              },
              { text: 'İptal', style: 'cancel' }
            ]);
          }}
        />
      ))}
    </AppScreen>
  );
}
