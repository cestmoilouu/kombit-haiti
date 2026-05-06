import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radii, spacing, shadows } from '../constants/theme';
import { LIVE_VEHICLES, VEHICLE_TYPES, HAITI_REGIONS } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';
import { formatHTG } from '../utils/format';

const RideConfirmScreen = ({ navigation, route }) => {
  const { t } = useLocale();
  const insets = useSafeAreaInsets();
  const { pickup, dropoff, vehicleId, fare } = route.params;

  const vehicleType = VEHICLE_TYPES.find((v) => v.id === vehicleId);
  const [phase, setPhase] = useState('searching'); // searching → matched → arriving → in_trip
  const [driver, setDriver] = useState(null);
  const [eta, setEta] = useState(vehicleType?.eta || 5);

  // Simulate matchmaking
  useEffect(() => {
    const tMatch = setTimeout(() => {
      const candidates = LIVE_VEHICLES.filter((v) => v.type === vehicleId);
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      setDriver(picked);
      setPhase('matched');
    }, 2200);
    return () => clearTimeout(tMatch);
  }, [vehicleId]);

  // Simulate ETA countdown
  useEffect(() => {
    if (phase !== 'matched' && phase !== 'arriving') return;
    const id = setInterval(() => {
      setEta((e) => {
        if (e <= 1) {
          clearInterval(id);
          setPhase('arriving');
          return 0;
        }
        return e - 1;
      });
    }, 8000);
    return () => clearInterval(id);
  }, [phase]);

  const onCancel = () => {
    Alert.alert(t('cancelRide'), 'Are you sure you want to cancel?', [
      { text: t('back'), style: 'cancel' },
      { text: t('cancelRide'), style: 'destructive', onPress: () => navigation.popToTop() },
    ]);
  };

  const initialRegion = {
    latitude: HAITI_REGIONS[0].lat,
    longitude: HAITI_REGIONS[0].lng,
    latitudeDelta: 0.025,
    longitudeDelta: 0.025,
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        style={StyleSheet.absoluteFill}
        initialRegion={initialRegion}
      >
        {/* Pickup */}
        <Marker coordinate={{ latitude: 18.5944, longitude: -72.3074 }}>
          <View style={[styles.pin, { backgroundColor: colors.primary }]}>
            <Ionicons name="navigate" size={12} color="#fff" />
          </View>
        </Marker>
        {/* Dropoff */}
        <Marker coordinate={{ latitude: 18.5125, longitude: -72.2853 }}>
          <View style={[styles.pin, { backgroundColor: colors.accent }]}>
            <Ionicons name="flag" size={12} color="#fff" />
          </View>
        </Marker>
        {/* Driver */}
        {driver ? (
          <Marker coordinate={{ latitude: driver.lat, longitude: driver.lng }}>
            <View style={[styles.driverPin, { backgroundColor: vehicleType.color }]}>
              <Ionicons
                name={vehicleId === 'taptap' ? 'bus' : vehicleId === 'moto' ? 'bicycle' : 'car-sport'}
                size={14}
                color="#fff"
              />
            </View>
          </Marker>
        ) : null}
        <Polyline
          coordinates={[
            { latitude: 18.5944, longitude: -72.3074 },
            { latitude: 18.5650, longitude: -72.2980 },
            { latitude: 18.5125, longitude: -72.2853 },
          ]}
          strokeColor={vehicleType.color}
          strokeWidth={4}
        />
      </MapView>

      {/* Top close */}
      <TouchableOpacity
        style={[styles.closeBtn, { top: insets.top + spacing.sm }]}
        onPress={() => navigation.popToTop()}
      >
        <Ionicons name="close" size={22} color={colors.text} />
      </TouchableOpacity>

      {/* Bottom sheet */}
      <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}>
        <View style={styles.handle} />

        {phase === 'searching' ? (
          <View style={styles.searchingWrap}>
            <ActivityIndicator size="large" color={vehicleType.color} />
            <Text style={styles.searchingTitle}>{t('findingDriver')}</Text>
            <Text style={styles.searchingSub}>{t('findingDriverEn')}</Text>
            <View style={styles.routeRow}>
              <View style={styles.routeCol}>
                <Text style={styles.routeLabel}>{t('pickUp')}</Text>
                <Text style={styles.routeValue}>{pickup}</Text>
              </View>
              <Ionicons name="arrow-forward" size={18} color={colors.textMuted} />
              <View style={styles.routeCol}>
                <Text style={styles.routeLabel}>{t('dropOff')}</Text>
                <Text style={styles.routeValue}>{dropoff}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>{t('cancelRide')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <View style={styles.driverRow}>
              <View style={[styles.driverAvatar, { backgroundColor: vehicleType.color + '22' }]}>
                <Ionicons name="person" size={26} color={vehicleType.color} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.driverName}>{driver?.driver}</Text>
                <Text style={styles.driverMeta}>
                  {driver?.plate} · {vehicleType.id.toUpperCase()}
                </Text>
                <View style={styles.starsRow}>
                  <Ionicons name="star" size={12} color={colors.warning} />
                  <Text style={styles.starsText}>{driver?.rating?.toFixed(1)}</Text>
                </View>
              </View>
              <View style={styles.etaBox}>
                <Text style={styles.etaValue}>{eta}</Text>
                <Text style={styles.etaLabel}>{t('minAway')}</Text>
              </View>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="call" size={18} color={colors.primary} />
                <Text style={styles.actionText}>{t('callDriver')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="chatbubble-ellipses" size={18} color={colors.primary} />
                <Text style={styles.actionText}>{t('messageDriver')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="shield-checkmark" size={18} color={colors.primary} />
                <Text style={styles.actionText}>Safety</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Trip</Text>
                <Text style={styles.summaryValue}>{pickup} → {dropoff}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Payment</Text>
                <Text style={styles.summaryValue}>MonCash</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Fare</Text>
                <Text style={[styles.summaryValue, { fontWeight: '800', color: colors.primary }]}>
                  {formatHTG(fare)}
                </Text>
              </View>
            </View>

            <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>{t('cancelRide')}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  pin: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
    ...shadows.card,
  },
  driverPin: {
    width: 32, height: 32, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
    ...shadows.card,
  },
  closeBtn: {
    position: 'absolute',
    left: spacing.md,
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    ...shadows.card,
  },
  sheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    ...shadows.modal,
  },
  handle: {
    alignSelf: 'center',
    width: 44, height: 4, borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  searchingWrap: { alignItems: 'center', paddingVertical: spacing.md },
  searchingTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: spacing.md },
  searchingSub: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: radii.md,
    marginTop: spacing.md,
  },
  routeCol: { flex: 1 },
  routeLabel: { fontSize: 11, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  routeValue: { fontSize: 14, fontWeight: '600', color: colors.text, marginTop: 2 },

  driverRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  driverAvatar: {
    width: 56, height: 56, borderRadius: 28,
    alignItems: 'center', justifyContent: 'center',
  },
  driverName: { fontSize: 17, fontWeight: '700', color: colors.text },
  driverMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  starsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  starsText: { fontSize: 12, color: colors.warning, fontWeight: '700', marginLeft: 3 },
  etaBox: { alignItems: 'center', backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 10, borderRadius: radii.md },
  etaValue: { fontSize: 22, fontWeight: '800', color: '#fff' },
  etaLabel: { fontSize: 10, color: 'rgba(255,255,255,0.85)', marginTop: 2 },

  actionsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    marginHorizontal: 4,
  },
  actionText: { marginLeft: 6, color: colors.primary, fontWeight: '700', fontSize: 12 },

  summaryCard: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: radii.md,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  summaryLabel: { fontSize: 13, color: colors.textSecondary },
  summaryValue: { fontSize: 13, color: colors.text, fontWeight: '600' },

  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  cancelText: { color: colors.error, fontWeight: '700', fontSize: 14 },
});

export default RideConfirmScreen;
