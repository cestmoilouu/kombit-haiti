import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { VEHICLE_TYPES, PLACE_SUGGESTIONS, HAITI_REGIONS } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';
import { estimateFare, formatHTG } from '../utils/format';

const RideScreen = ({ navigation, route }) => {
  const { t } = useLocale();
  const initialType = route?.params?.type || 'taptap';

  const [pickup, setPickup] = useState('Champ de Mars');
  const [dropoff, setDropoff] = useState('');
  const [selectedType, setSelectedType] = useState(initialType);
  const [distanceKm] = useState(4.2); // mocked

  const filtered = useMemo(() => {
    const q = dropoff.toLowerCase().trim();
    if (!q) return PLACE_SUGGESTIONS;
    return PLACE_SUGGESTIONS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q)
    );
  }, [dropoff]);

  const initialRegion = {
    latitude: HAITI_REGIONS[0].lat,
    longitude: HAITI_REGIONS[0].lng,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
  };

  const onRequest = () => {
    const v = VEHICLE_TYPES.find((x) => x.id === selectedType);
    navigation.navigate('RideConfirm', {
      pickup,
      dropoff: dropoff || 'Pétion-Ville',
      vehicleId: selectedType,
      fare: estimateFare(v, distanceKm),
      distanceKm,
    });
  };

  const v = VEHICLE_TYPES.find((x) => x.id === selectedType);
  const fare = v ? estimateFare(v, distanceKm) : 0;

  return (
    <View style={styles.container}>
      <Header title={t('whereTo')} onBack={() => navigation.goBack()} />

      <View style={styles.mapWrap}>
        <MapView
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          style={StyleSheet.absoluteFill}
          initialRegion={initialRegion}
        >
          <Marker coordinate={{ latitude: 18.5944, longitude: -72.3074 }} pinColor={colors.primary}>
            <View style={[styles.pin, { backgroundColor: colors.primary }]}>
              <Ionicons name="navigate" size={12} color="#fff" />
            </View>
          </Marker>
          <Marker coordinate={{ latitude: 18.5125, longitude: -72.2853 }} pinColor={colors.accent}>
            <View style={[styles.pin, { backgroundColor: colors.accent }]}>
              <Ionicons name="flag" size={12} color="#fff" />
            </View>
          </Marker>
          <Polyline
            coordinates={[
              { latitude: 18.5944, longitude: -72.3074 },
              { latitude: 18.5650, longitude: -72.2980 },
              { latitude: 18.5125, longitude: -72.2853 },
            ]}
            strokeColor={colors.primary}
            strokeWidth={4}
          />
        </MapView>
      </View>

      <ScrollView
        style={styles.sheet}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
        showsVerticalScrollIndicator={false}
      >
        {/* Locations */}
        <View style={styles.locations}>
          <View style={styles.locRow}>
            <View style={[styles.locDot, { backgroundColor: colors.primary }]} />
            <TextInput
              value={pickup}
              onChangeText={setPickup}
              placeholder={t('pickUp')}
              style={styles.locInput}
              placeholderTextColor={colors.textMuted}
            />
          </View>
          <View style={styles.locDivider} />
          <View style={styles.locRow}>
            <View style={[styles.locDot, { backgroundColor: colors.accent }]} />
            <TextInput
              value={dropoff}
              onChangeText={setDropoff}
              placeholder={t('dropOff')}
              style={styles.locInput}
              placeholderTextColor={colors.textMuted}
            />
          </View>
        </View>

        {/* Suggestions */}
        {dropoff.length === 0 || filtered.length > 0 ? (
          <View>
            <Text style={styles.sectionTitle}>Suggestions</Text>
            {filtered.slice(0, 4).map((p) => (
              <TouchableOpacity
                key={p.id}
                style={styles.suggestion}
                onPress={() => setDropoff(p.name)}
              >
                <View style={styles.suggIcon}>
                  <Ionicons name="location" size={16} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.suggName}>{p.name}</Text>
                  <Text style={styles.suggAddr}>{p.address}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        {/* Vehicle types */}
        <Text style={styles.sectionTitle}>Choose vehicle</Text>
        {VEHICLE_TYPES.map((v) => {
          const f = estimateFare(v, distanceKm);
          const active = v.id === selectedType;
          return (
            <TouchableOpacity
              key={v.id}
              activeOpacity={0.85}
              onPress={() => setSelectedType(v.id)}
              style={[styles.vehicle, active && { borderColor: v.color, backgroundColor: v.color + '11' }]}
            >
              <View style={[styles.vehIcon, { backgroundColor: v.color + '22' }]}>
                <Ionicons
                  name={v.id === 'taptap' ? 'bus' : v.id === 'moto' ? 'bicycle' : 'car-sport'}
                  size={22}
                  color={v.color}
                />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.vehName}>{t(v.nameKey)}</Text>
                <Text style={styles.vehDesc}>{t(v.descKey)}</Text>
                <Text style={styles.vehMeta}>{v.capacity} · {v.eta} min</Text>
              </View>
              <Text style={[styles.vehPrice, active && { color: v.color }]}>{formatHTG(f)}</Text>
            </TouchableOpacity>
          );
        })}

        {/* Fare summary */}
        <View style={styles.fareCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.fareLabel}>{t('estimatedFare')}</Text>
            <Text style={styles.fareValue}>{formatHTG(fare)}</Text>
            <Text style={styles.fareSub}>{distanceKm.toFixed(1)} km · {Math.round(distanceKm * 3)} min</Text>
          </View>
          <Ionicons name="cash-outline" size={32} color={colors.success} />
        </View>

        <View style={{ paddingHorizontal: spacing.md }}>
          <PrimaryButton title={t('requestRide')} onPress={onRequest} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  mapWrap: { height: 220, backgroundColor: colors.border },
  sheet: {
    flex: 1,
    backgroundColor: colors.background,
    marginTop: -spacing.lg,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: spacing.md,
  },
  pin: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  locations: {
    backgroundColor: '#fff',
    margin: spacing.md,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    ...shadows.card,
  },
  locRow: { flexDirection: 'row', alignItems: 'center', height: 48 },
  locDot: { width: 10, height: 10, borderRadius: 5, marginRight: spacing.md },
  locInput: { flex: 1, fontSize: 14, color: colors.text },
  locDivider: { height: 1, backgroundColor: colors.border, marginLeft: 22 },
  sectionTitle: {
    fontSize: 14, fontWeight: '700', color: colors.text,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
  },
  suggIcon: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.primary + '11',
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  suggName: { fontSize: 14, fontWeight: '600', color: colors.text },
  suggAddr: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },

  vehicle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.card,
  },
  vehIcon: {
    width: 44, height: 44, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
  },
  vehName: { fontSize: 15, fontWeight: '700', color: colors.text },
  vehDesc: { fontSize: 12, color: colors.textSecondary },
  vehMeta: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  vehPrice: { fontSize: 16, fontWeight: '800', color: colors.text },

  fareCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    ...shadows.card,
  },
  fareLabel: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
  fareValue: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 2 },
  fareSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});

export default RideScreen;
