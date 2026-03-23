import { useState } from 'react';
import { Alert, Text } from 'react-native';
import { AppButton } from '@/src/components/common/AppButton';
import { AppInput } from '@/src/components/common/AppInput';
import { AppScreen } from '@/src/components/common/AppScreen';
import { InfoCard } from '@/src/components/common/InfoCard';
import { SectionTitle } from '@/src/components/common/SectionTitle';
import { ErrorView, LoadingView } from '@/src/components/common/StateView';
import { useMyAttendanceCount, useMyAttendances, useSubmitAttendance } from '@/src/hooks/useAttendance';
import { formatDateTime, getErrorMessage } from '@/src/utils/format';

export default function AttendancePage() {
  const attendancesQuery = useMyAttendances();
  const countQuery = useMyAttendanceCount();
  const submitMutation = useSubmitAttendance();
  const [sessionId, setSessionId] = useState('');
  const [qrKey, setQrKey] = useState('');

  const onSubmit = () => {
    const parsed = Number(sessionId);
    if (!parsed || !qrKey.trim()) {
      Alert.alert('Eksik bilgi', 'Session id ve qr key girmen lazım.');
      return;
    }

    submitMutation.mutate(
      { sessionId: parsed, qrKey },
      {
        onSuccess: () => {
          Alert.alert('Başarılı', 'Yoklama gönderildi.');
          setSessionId('');
          setQrKey('');
        },
        onError: (error) => Alert.alert('Hata', getErrorMessage(error))
      }
    );
  };

  return (
    <AppScreen>
      <SectionTitle title="Yoklama" subtitle="/api/attendance uçları için hazır ekran" />

      <InfoCard title="Toplam katılımım">
        {countQuery.isLoading ? <LoadingView /> : <Text>{countQuery.data?.count ?? 0}</Text>}
      </InfoCard>

      <InfoCard title="QR ile yoklama gönder">
        <AppInput label="Session ID" keyboardType="numeric" value={sessionId} onChangeText={setSessionId} placeholder="1" />
        <AppInput label="QR Key" value={qrKey} onChangeText={setQrKey} placeholder="qr-secret-key" autoCapitalize="none" />
        <AppButton title="Yoklama Gönder" loading={submitMutation.isPending} onPress={onSubmit} />
      </InfoCard>

      <SectionTitle title="Geçmiş katılımlar" />
      {attendancesQuery.isLoading ? <LoadingView /> : null}
      {attendancesQuery.isError ? <ErrorView label="Katılımlar alınamadı." /> : null}
      {attendancesQuery.data?.map((item) => (
        <InfoCard key={item.id}>
          <Text>Session: {item.sessionId ?? '-'}</Text>
          <Text>Tarih: {formatDateTime(item.attendedAt)}</Text>
        </InfoCard>
      ))}
    </AppScreen>
  );
}
