# Kombit — Haiti's all-in-one mobility app

> **Vwayaje. Manje. Lwe. Ann ale!** 🇭🇹
>
> Kombit (Kreyòl for "communal work") is an Uber-style super-app tailored to Haiti's transport reality. Riders can hail a **taptap**, **moto-taxi**, or **taxi**, order food delivery, and rent cars or motorcycles — all from one app.

This is a **React Native (Expo)** source-code prototype with bilingual UI (English + Haitian Kreyòl), Haiti-specific pricing in HTG, and a live map of nearby vehicles around Port-au-Prince.

---

## ✨ Features

### 🚗 Vwayaje — Ride hailing
- **Taptap** — shared route, cheapest fare (from 25 HTG)
- **Moto-Taxi** — fastest in traffic (from 100 HTG)
- **Taxi** — private ride, AC available (from 300 HTG)
- Pickup / drop-off search with Haiti landmark suggestions (Champ de Mars, Aéroport Toussaint Louverture, Marché en Fer, etc.)
- Real-time fare estimate, driver matching, ETA countdown, in-trip actions (call, message, safety)

### 🍽️ Manje — Food delivery (Uber Eats-style)
- Curated Haitian restaurants: **Chez Yvonne**, **Lakay BBQ**, **Patisserie Marie Beliard**, **Pizza Garden PAP**, **Epis Café**
- Local dishes: griot ak bannann, diri kole ak pwa, soup joumou, lambi boukannen, pâté haïtien, pen patat
- Search by dish or cuisine, category browse, cart with qty controls
- Checkout with **MonCash, NatCash, card, or cash**

### 🔑 Lwe — Rentals
- **Cars**: Toyota RAV4, Hyundai Elantra, Nissan Patrol, Toyota Corolla
- **Motorcycles**: Honda CG 150, Yamaha YBR 125, Honda XR 250 (off-road), Bajaj Pulsar 180
- Daily / weekly pricing in HTG, optional insurance toggle
- Day-counter, dynamic total, location filter (Port-au-Prince, Pétion-Ville, Jacmel, etc.)

### 🗺️ Live Kat — Live map
- Real-time view of all **taptaps, motos, and taxis** around Port-au-Prince
- Animated jitter simulates live movement
- Filter by vehicle type, tap any marker for driver details, request that exact vehicle directly
- Color-coded legend & live counts

---

## 📂 Project structure

```
kombit/
├── App.js                         # Root component (NavigationContainer + LocaleProvider)
├── app.json                       # Expo config (Google Maps API key placeholders, location perms)
├── package.json
├── babel.config.js
└── src/
    ├── navigation/
    │   └── AppNavigator.js        # Bottom tabs + stack
    ├── screens/
    │   ├── HomeScreen.js          # Service tiles, vehicle quick-pick, popular restaurants
    │   ├── MapScreen.js           # Live map with all vehicles + filter chips
    │   ├── RideScreen.js          # Pickup/dropoff + vehicle picker + fare estimate
    │   ├── RideConfirmScreen.js   # Driver matching, ETA, in-trip card
    │   ├── FoodScreen.js          # Restaurant list + categories + search
    │   ├── RestaurantDetailScreen.js  # Menu + cart
    │   ├── CheckoutScreen.js      # Payment selection (MonCash/NatCash/Card/Cash) + totals
    │   ├── RentalScreen.js        # Cars / motos tab switcher
    │   ├── RentalDetailScreen.js  # Specs, day-picker, insurance toggle, booking
    │   ├── OrdersScreen.js        # Order history (rides/food/rentals)
    │   └── ProfileScreen.js       # User profile, payment methods, addresses
    ├── components/
    │   ├── Header.js
    │   ├── PrimaryButton.js
    │   ├── ServiceTile.js
    │   ├── RestaurantCard.js
    │   └── RentalCard.js
    ├── data/
    │   └── mockData.js            # Vehicles, drivers, restaurants, rentals, orders
    ├── i18n/
    │   ├── strings.js             # EN + Krey\u00f2l labels
    │   └── LocaleContext.js
    ├── constants/
    │   └── theme.js               # Haitian-flag-inspired theme (blue + red)
    └── utils/
        └── format.js              # HTG formatting, fare estimator, haversine
```

---

## 🚀 Getting started

### Prerequisites
- **Node 18+** and **npm** (or yarn)
- **Expo CLI**: `npm i -g expo-cli`
- **Expo Go** app on your phone (iOS / Android), OR an Android Studio / Xcode simulator

### Install & run

```bash
cd kombit
rm -rf node_modules package-lock.json   # clean any prior SDK 50 install
npm install
npx expo install --fix                  # auto-aligns deps to SDK 54
npx expo start --clear
```

Then scan the QR code with **Expo Go** (Android) or the **Camera app** (iOS).

> ⚠️ **Expo Go SDK must match.** This project targets **Expo SDK 54**. If your Expo Go app on the phone is a different SDK, update Expo Go from the App Store / Play Store, or reinstall it (the latest Expo Go always ships the newest SDK).

### Maps setup
The app uses `react-native-maps`. For Android (and on iOS if you don't use Apple Maps), add a **Google Maps API key** to `app.json`:

```json
"ios": { "config": { "googleMapsApiKey": "YOUR_IOS_KEY" } },
"android": { "config": { "googleMaps": { "apiKey": "YOUR_ANDROID_KEY" } } }
```

When running in **Expo Go**, the iOS map will use Apple Maps (no key needed). The Android map needs a Google key.

---

## 🎨 Design notes

- **Theme** — primary blue **#00209F** and accent red **#D21034** echo the Haitian flag.
- **Service colors** — taptap orange, moto purple, taxi yellow, food red, rental teal — keep each vertical visually distinct on the live map and in the home tiles.
- **Bilingual** — primary action verbs use Kreyòl (`Vwayaje`, `Manje`, `Lwe`, `Mande yon machin`) with short English supporting copy.
- **Currency** — all prices shown in **HTG** with French-Haiti number formatting.
- **Payments** — first-class support for **MonCash** and **NatCash** (Haiti's mobile money), plus card and cash.

---

## 🧪 What's mocked vs. what's real

| Layer | Status |
|---|---|
| UI / navigation | ✅ Fully implemented |
| Map rendering & markers | ✅ Real `react-native-maps` |
| Live vehicle simulation | ✅ Simulated jitter every 2.2s |
| Restaurants, drivers, rentals | ✅ Hardcoded in `src/data/mockData.js` |
| Routing / actual driver dispatch | ⛔ Mocked (replace with backend) |
| Payments | ⛔ Mocked (integrate MonCash & NatCash SDKs) |
| Authentication | ⛔ Not included (add Firebase / Supabase / custom) |
| Push notifications | ⛔ Not included (add expo-notifications) |

---

## 🔌 Suggested next steps to ship

1. **Backend** — replace `mockData.js` with a real API (Node + PostgreSQL/PostGIS, or Supabase).
2. **Driver app** — a sister app for drivers to receive ride requests and food deliveries.
3. **Payments** — integrate **MonCash API** (Digicel) and **NatCash API** (Natcom).
4. **Routing** — Google Directions API or open-source OSRM for real polylines & ETAs.
5. **Real-time** — websockets (Socket.io) or Supabase Realtime for live vehicle positions.
6. **Auth** — phone-OTP via Twilio or Firebase Auth (most Haitian users sign up by phone).
7. **Offline** — cache restaurant menus & last known vehicle positions for unstable connectivity.

---

## 🇭🇹 Made for Ayiti

Kombit isn't just an Uber clone — it's tuned to how people actually move and eat in Haiti: shared taptaps for the daily commute, motos for cutting through Port-au-Prince traffic, MonCash for payments, and griot for lunch. **Ann ale!**
