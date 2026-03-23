import { Text, View } from 'react-native';
import { AppScreen } from '@/src/components/common/AppScreen';
import { InfoCard } from '@/src/components/common/InfoCard';
import { SectionTitle } from '@/src/components/common/SectionTitle';

export default function DemoInfoPage() {
  return (
    <AppScreen>
      <SectionTitle title="Kurulum Notları" subtitle="Zip içindeki önemli varsayımlar" />
      <InfoCard title="Bu template ne bekliyor?">
        <Text>- EXPO_PUBLIC_API_URL .env içine yazılmalı.</Text>
        <Text>- Login response içinde token, tokenType ve user alanları gelmeli.</Text>
        <Text>- Uygulama register ekranı yerine doğrudan login akışına odaklandı.</Text>
      </InfoCard>
      <InfoCard title="İlk komutlar">
        <Text>npm install</Text>
        <Text>npm run dev</Text>
      </InfoCard>
    </AppScreen>
  );
}
