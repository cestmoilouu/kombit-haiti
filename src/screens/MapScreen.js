import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radii, spacing, shadows } from '../constants/theme';
import { LIVE_VEHICLES, HAITI_REGIONS } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';

const TYPE_COLORS = {
  taptap: colors.taptap,
  moto: colors.moto,
  taxi: colors.taxi,
};

const TYPE_ICONS = {
  taptap: 'bus',
  moto: 'bicycle',
  taxi: 'car-sport',
};

// Simulate live movement: small lat/lng jitter every 2s
const useJitter = (vehicles) => {
  const [jittered, setJittered] = useState(vehicles);

  useEffect(() => {
    const id = setInterval(() => {
      setJittered((current) =>
        current.map((v) => ({
          ...v,
          lat: v.lat + (Math.random() - 0.5) * 0.0008,
          lng: v.lng + (Math.random() - 0.5) * 0.0008,
        }))
      );
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return jittered;
};

const MapScreen = ({ navigation }) => {
  const { t } = useLocale();
  const insets = useSafeAreaInsets();
  const mapRef = useRef(null);

  const [filter, setFilter] = useState('all'); // all | taptap | moto | taxi
  const [selected, setSelected] = useState(null);
  const liveVehicles = useJitter(LIVE_VEHICLES);

  const filtered = useMemo(() => {
    if (filter === 'all') return liveVehicles;
    return liveVehicles.filter((v) => v.type === filter);
  }, [filter, liveVehicles]);

  const counts = useMemo(() => {
    const c = { taptap: 0, moto: 0, taxi: 0 };
    liveVehicles.forEach((v) => (c[v.type] = (c[v.type] || 0) + 1));
    return c;
  }, [liveVehicles]);

  const initialRegion = {
    latitude: HAITI_REGIONS[0].lat,
    longitude: HAITI_REGIONS[0].lng,
    latitudeDelta: 0.04,
    longitudeDelta: 0.04,
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        style={StyleSheet.absoluteFill}
        initialRegion={initialRegion}
        showsUserLocation
        showsMyLocationButton={false}
      >
        {filtered.map((v) => (
          <Marker
            key={v.id}
            coordinate={{ latitude: v.lat, longitude: v.lng }}
            onPress={() => setSelected(v)}
            anchor={{ x: 0.5, y: 0.5 }}
          >
            <View style={[styles.markerDot, { backgroundColor: TYPE_COLORS[v.type] }]}>
              <Ionicons name={TYPE_ICONS[v.type]} size={14} color="#fff" />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Top bar */}
      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <Text style={styles.topTitle}>{t('mapHeading')}</Text>
        <Text style={styles.topSub}>
          {counts.taptap} taptaps · {counts.moto} motos · {counts.taxi} taxis
        </Text>

        {/* Filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          <FilterChip active={filter === 'all'} label="All" onPress={() => setFilter('all')} color={colors.primary} />
          <FilterChip active={filter === 'taptap'} label="Taptap" onPress={() => setFilter('taptap')} color={colors.taptap} />
          <FilterChip active={filter === 'moto'} label="Moto" onPress={() => setFilter('moto')} color={colors.moto} />
          <FilterChip active={filter === 'taxi'} label="Taxi" onPress={() => setFilter('taxi')} color={colors.taxi} />
        </ScrollView>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <LegendItem color={colors.taptap} icon="bus" label={t('mapLegendTaptap')} />
        <LegendItem color={colors.moto} icon="bicycle" label={t('mapLegendMoto')} />
        <LegendItem color={colors.taxi} icon="car-sport" label={t('mapLegendTaxi')} />
      </View>

      {/* Selected vehicle bottom sheet */}
      {selected ? (
        <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetRow}>
            <View style={[styles.sheetIcon, { backgroundColor: TYPE_COLORS[selected.type] + '22' }]}>
              <Ionicons name={TYPE_ICONS[selected.type]} size={22} color={TYPE_COLORS[selected.type]} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={styles.sheetName}>{selected.driver}</Text>
              <Text style={styles.sheetMeta}>
                {selected.type.toUpperCase()} · {selected.plate}
              </Text>
              {selected.route ? <Text style={styles.sheetRoute}>{selected.route}</Text> : null}
            </View>
            <View style={styles.rating}>
              <Ionicons name="star" size={12} color={colors.warning} />
              <Text style={styles.ratingText}>{selected.rating.toFixed(1)}</Text>
            </View>
          </View>
          <View style={styles.sheetActions}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: colors.primary }]}
              onPress={() => {
                setSelected(null);
                navigation.navigate('Home', {
                  screen: 'Ride',
                  params: { type: selected.type },
                });
              }}
            >
              <Text style={styles.actionBtnText}>Request this {selected.type}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelected(null)}>
              <Ionicons name="close" size={20} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
    </View>
  );
};

const FilterChip = ({ active, label, onPress, color }) => (
  <TouchableOpacity
    activeOpacity={0.85}
    onPress={onPress}
    style={[
      styles.chip,
      {
        backgroundColor: active ? color : '#fff',
        borderColor: active ? color : colors.border,
      },
    ]}
  >
    <Text style={[styles.chipText, { color: active ? '#fff' : colors.text }]}>{label}</Text>
  </TouchableOpacity>
);

const LegendItem = ({ color, icon, label }) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendDot, { backgroundColor: color }]}>
      <Ionicons name={icon} size={10} color="#fff" />
    </View>
    <Text style={styles.legendLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    backgroundColor: 'rgba(255,255,255,0.96)',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    ...shadows.card,
  },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  topSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  chipRow: { paddingTop: spacing.sm, paddingRight: spacing.md },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radii.full,
    marginRight: 8,
    borderWidth: 1,
  },
  chipText: { fontSize: 12, fontWeight: '700' },

  markerDot: {
    width: 30, height: 30, borderRadius: 15,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
    ...shadows.card,
  },
  legend: {
    position: 'absolute',
    right: spacing.md,
    top: '40%',
    backgroundColor: '#fff',
    padding: spacing.sm,
    borderRadius: radii.md,
    ...shadows.card,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  legendDot: {
    width: 18, height: 18, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 6,
  },
  legendLabel: { fontSize: 11, color: colors.text, fontWeight: '600' },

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
  sheetHandle: {
    alignSelf: 'center',
    width: 44, height: 4, borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  sheetRow: { flexDirection: 'row', alignItems: 'center' },
  sheetIcon: {
    width: 48, height: 48, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  sheetName: { fontSize: 16, fontWeight: '700', color: colors.text },
  sheetMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  sheetRoute: { fontSize: 12, color: colors.primary, marginTop: 2, fontWeight: '600' },
  rating: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: radii.sm,
  },
  ratingText: { fontSize: 12, color: colors.warning, fontWeight: '700', marginLeft: 3 },

  sheetActions: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md },
  actionBtn: {
    flex: 1,
    height: 48,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
  },
  actionBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  closeBtn: {
    width: 48, height: 48, marginLeft: spacing.sm,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.background,
  },
});

export default MapScreen;
