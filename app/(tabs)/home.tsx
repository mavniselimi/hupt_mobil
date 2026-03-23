import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { AppButton } from '@/src/components/common/AppButton';
import { AppScreen } from '@/src/components/common/AppScreen';
import { InfoCard } from '@/src/components/common/InfoCard';
import { SectionTitle } from '@/src/components/common/SectionTitle';
import { EmptyView, ErrorView, LoadingView } from '@/src/components/common/StateView';
import { EventCard } from '@/src/components/cards/EventCard';
import { SessionCard } from '@/src/components/cards/SessionCard';
import { useMyAttendanceCount } from '@/src/hooks/useAttendance';
import { useCurrentUser } from '@/src/hooks/useCurrentUser';
import { useEvents } from '@/src/hooks/useEvents';
import { useActiveSessions } from '@/src/hooks/useSessions';

export default function HomePage() {
  const userQuery = useCurrentUser();
  const eventsQuery = useEvents();
  const sessionsQuery = useActiveSessions();
  const attendanceCountQuery = useMyAttendanceCount();

  return (
    <AppScreen>
      <SectionTitle
        title={`Selam ${userQuery.data?.username ?? 'kanka'}`}
        subtitle="Backend'deki canlı endpoint'lere bağlanan mobil ana ekran"
      />

      <InfoCard title="Hızlı Özet">
        <Text>Aktif etkinlikler: {eventsQuery.data?.length ?? 0}</Text>
        <Text>Aktif oturumlar: {sessionsQuery.data?.length ?? 0}</Text>
        <Text>Katılım sayım: {attendanceCountQuery.data?.count ?? 0}</Text>
      </InfoCard>

      <View style={{ gap: 10 }}>
        <SectionTitle title="Yaklaşan Etkinlikler" />
        {eventsQuery.isLoading ? <LoadingView /> : null}
        {eventsQuery.isError ? <ErrorView label="Etkinlikler çekilemedi." /> : null}
        {!eventsQuery.isLoading && !eventsQuery.isError && (eventsQuery.data?.length ?? 0) === 0 ? <EmptyView label="Etkinlik bulunamadı." /> : null}
        {eventsQuery.data?.slice(0, 3).map((event) => (
          <EventCard key={event.id} event={event} onPress={() => router.push(`/details/${event.id}`)} />
        ))}
      </View>

      <View style={{ gap: 10 }}>
        <SectionTitle title="Aktif Oturumlar" />
        {sessionsQuery.isLoading ? <LoadingView /> : null}
        {sessionsQuery.isError ? <ErrorView label="Oturumlar yüklenemedi." /> : null}
        {sessionsQuery.data?.slice(0, 3).map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </View>

      <AppButton title="Tüm etkinliklere git" variant="secondary" onPress={() => router.push('/(tabs)/events')} />
    </AppScreen>
  );
}
