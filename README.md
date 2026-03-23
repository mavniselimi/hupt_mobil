# HUPT Mobile Starter

Bu paket, `mavniselimi/backend_hupt_app` reposundaki Spring Boot backend'e bağlanacak şekilde hazırlanmış bir Expo + React Native başlangıç projesidir.

## Bu zip ne içeriyor?

- Expo Router tabanlı navigasyon
- JWT token saklama için `expo-secure-store`
- API istekleri için Axios
- Server state için TanStack Query
- Global auth state için Zustand
- Login, home, etkinlikler, yoklama ve profil ekranları
- Backend'deki gerçek endpoint isimlerine göre hazırlanmış servisler

## Kurulum

1. Zip'i aç.
2. `.env.example` dosyasını `.env` olarak kopyala.
3. `EXPO_PUBLIC_API_URL` değerini backend adresine göre düzenle.
4. Aşağıdaki komutları çalıştır:

```bash
npm install
npm run dev
```

## Varsayılan backend beklentileri

Uygulama aşağıdaki endpoint'leri kullanır:

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/events`
- `GET /api/events/{id}`
- `POST /api/events/{id}/register/me`
- `GET /api/events/me/registered`
- `GET /api/sessions/active`
- `GET /api/sessions/event/{eventId}`
- `GET /api/attendance/me`
- `GET /api/attendance/me/count`
- `POST /api/attendance/submit`

## Login response beklentisi

```json
{
  "token": "jwt-token",
  "tokenType": "Bearer",
  "user": {
    "id": 1,
    "username": "abdulkadir",
    "email": "mail@example.com",
    "role": "ROLE_USER"
  }
}
```

## Notlar

- `register` endpoint repo içinde görünmediği için bu starter'da register ekranı koymadım.
- Android emülatörde `localhost` yerine bazen `10.0.2.2` kullanman gerekir.
- Fiziksel telefonda test edeceksen backend'in aynı ağda erişilebilir olmalı.
# hupt_mobil
