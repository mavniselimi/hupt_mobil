import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Text } from 'react-native';
import { getEventById } from '@/src/api/events';
import { AppScreen } from '@/src/components/common/AppScreen';
import { InfoCard } from '@/src/components/common/InfoCard';
import { SectionTitle } from '@/src/components/common/SectionTitle';
import { EmptyView, ErrorView, LoadingView } from '@/src/components/common/StateView';
import { SessionCard } from '@/src/components/cards/SessionCard';
import { useSessionsByEvent } from '@/src/hooks/useSessions';
import { formatDateTime } from '@/src/utils/format';

export default function EventDetailPage() {
  const params = useLocalSearchParams<{ id: string }>();
  const eventId = Number(params.id);

  const eventQuery = useQuery({
    queryKey: ['event', eventId],
    queryFn: () => getEventById(eventId),
    enabled: Number.isFinite(eventId)
  });
  const sessionsQuery = useSessionsByEvent(eventId);

  return (
    <AppScreen>
      {eventQuery.isLoading ? <LoadingView /> : null}
      {eventQuery.isError ? <ErrorView label="Etkinlik detayı alınamadı." /> : null}
      {eventQuery.data ? (
        <>
          <SectionTitle title={eventQuery.data.title} subtitle={eventQuery.data.location || 'Konum bilgisi yok'} />
          <InfoCard title="Açıklama">
            <Text>{eventQuery.data.description || 'Açıklama yok.'}</Text>
            <Text>Başlangıç: {formatDateTime(eventQuery.data.startTime)}</Text>
            <Text>Bitiş: {formatDateTime(eventQuery.data.endTime)}</Text>
          </InfoCard>

          <SectionTitle title="Oturumlar" />
          {sessionsQuery.isLoading ? <LoadingView label="Oturumlar yükleniyor..." /> : null}
          {sessionsQuery.isError ? <ErrorView label="Oturumlar alınamadı." /> : null}
          {!sessionsQuery.isLoading && !sessionsQuery.isError && (sessionsQuery.data?.length ?? 0) === 0 ? <EmptyView label="Bu etkinlik için oturum yok." /> : null}
          {sessionsQuery.data?.map((session) => <SessionCard key={session.id} session={session} />)}
        </>
      ) : null}
    </AppScreen>
  );
}
