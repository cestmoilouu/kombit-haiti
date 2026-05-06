import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import PrimaryButton from '../components/PrimaryButton';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { RENTAL_CARS, RENTAL_MOTOS } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';
import { formatHTG } from '../utils/format';

const RentalDetailScreen = ({ navigation, route }) => {
  const { t } = useLocale();
  const insets = useSafeAreaInsets();
  const { itemId, kind } = route.params;
  const list = kind === 'car' ? RENTAL_CARS : RENTAL_MOTOS;
  const item = list.find((x) => x.id === itemId);

  const [days, setDays] = useState(3);
  const [withInsurance, setWithInsurance] = useState(true);
  const insuranceFee = kind === 'car' ? 800 : 300;

  const total = useMemo(() => {
    let base = item.pricePerDay * days;
    if (days >= 7) base = item.pricePerWeek * Math.floor(days / 7) + item.pricePerDay * (days % 7);
    if (withInsurance) base += insuranceFee * days;
    return base;
  }, [days, withInsurance, item, insuranceFee]);

  const onBook = () => {
    Alert.alert(
      'Booking confirmed! 🎉',
      `Your ${item.name} is reserved for ${days} day${days > 1 ? 's' : ''}.\nTotal: ${formatHTG(total)}`,
      [{ text: 'OK', onPress: () => navigation.popToTop() }]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: item.image }} style={styles.hero} />
        <TouchableOpacity
          style={[styles.backBtn, { top: insets.top + spacing.sm }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.body}>
          <View style={styles.headRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.type}>{item.type}</Text>
            </View>
            <View style={styles.rating}>
              <Ionicons name="star" size={14} color={colors.warning} />
              <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
            </View>
          </View>

          <View style={styles.specsRow}>
            {kind === 'car' ? (
              <>
                <Spec icon="people" label={`${item.seats} seats`} />
                <Spec icon="cog" label={item.transmission} />
                <Spec icon="speedometer" label={item.fuel} />
              </>
            ) : (
              <>
                <Spec icon="speedometer" label={`${item.cc} cc`} />
                <Spec icon="cog" label={item.transmission} />
              </>
            )}
            <Spec icon="location" label={item.location} />
          </View>

          <Text style={styles.section}>Features</Text>
          <View style={styles.featuresWrap}>
            {item.features.map((f) => (
              <View key={f} style={styles.feature}>
                <Ionicons name="checkmark" size={14} color={colors.success} />
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.section}>Rental period</Text>
          <View style={styles.daysRow}>
            <TouchableOpacity onPress={() => setDays(Math.max(1, days - 1))} style={styles.daysBtn}>
              <Ionicons name="remove" size={18} color={colors.text} />
            </TouchableOpacity>
            <View style={styles.daysBox}>
              <Text style={styles.daysValue}>{days}</Text>
              <Text style={styles.daysLabel}>day{days > 1 ? 's' : ''}</Text>
            </View>
            <TouchableOpacity onPress={() => setDays(days + 1)} style={styles.daysBtn}>
              <Ionicons name="add" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Insurance toggle */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setWithInsurance((v) => !v)}
            style={[styles.insurance, withInsurance && { borderColor: colors.success, backgroundColor: colors.success + '11' }]}
          >
            <Ionicons name="shield-checkmark" size={22} color={withInsurance ? colors.success : colors.textMuted} />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={styles.insTitle}>Add insurance</Text>
              <Text style={styles.insSub}>{formatHTG(insuranceFee)} / day · covers damage & theft</Text>
            </View>
            <View style={[styles.toggle, withInsurance && styles.toggleOn]}>
              <View style={[styles.toggleDot, withInsurance && styles.toggleDotOn]} />
            </View>
          </TouchableOpacity>

          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>{t('dailyRate')}</Text>
              <Text style={styles.priceValue}>{formatHTG(item.pricePerDay)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>{days} days</Text>
              <Text style={styles.priceValue}>{formatHTG(item.pricePerDay * days)}</Text>
            </View>
            {withInsurance && (
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>{t('insurance')}</Text>
                <Text style={styles.priceValue}>{formatHTG(insuranceFee * days)}</Text>
              </View>
            )}
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { fontWeight: '800', color: colors.text }]}>{t('total')}</Text>
              <Text style={[styles.priceValue, { fontSize: 20, fontWeight: '800', color: colors.rental }]}>
                {formatHTG(total)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <PrimaryButton title={`${t('bookNow')} · ${formatHTG(total)}`} onPress={onBook} />
      </View>
    </View>
  );
};

const Spec = ({ icon, label }) => (
  <View style={styles.spec}>
    <Ionicons name={icon} size={14} color={colors.textSecondary} />
    <Text style={styles.specText}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { width: '100%', height: 240, backgroundColor: colors.border },
  backBtn: {
    position: 'absolute',
    left: spacing.md,
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    ...shadows.card,
  },
  body: {
    backgroundColor: colors.background,
    padding: spacing.md,
    marginTop: -spacing.lg,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
  },
  headRow: { flexDirection: 'row', alignItems: 'flex-start' },
  name: { fontSize: 22, fontWeight: '800', color: colors.text },
  type: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  rating: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: radii.full,
  },
  ratingText: { fontSize: 13, color: colors.warning, fontWeight: '700', marginLeft: 4 },

  specsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md },
  spec: { flexDirection: 'row', alignItems: 'center', marginRight: spacing.md, marginBottom: 8 },
  specText: { marginLeft: 4, fontSize: 12, color: colors.textSecondary, fontWeight: '600' },

  section: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  featuresWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  feature: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: radii.full,
    marginRight: 6, marginBottom: 6,
    ...shadows.card,
  },
  featureText: { marginLeft: 4, fontSize: 12, color: colors.text, fontWeight: '600' },

  daysRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    ...shadows.card,
  },
  daysBtn: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.background,
  },
  daysBox: { alignItems: 'center' },
  daysValue: { fontSize: 28, fontWeight: '800', color: colors.text },
  daysLabel: { fontSize: 12, color: colors.textSecondary },

  insurance: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    marginTop: spacing.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...shadows.card,
  },
  insTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  insSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  toggle: {
    width: 44, height: 26, borderRadius: 13,
    backgroundColor: colors.border,
    padding: 3,
  },
  toggleOn: { backgroundColor: colors.success },
  toggleDot: {
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: '#fff',
  },
  toggleDotOn: { transform: [{ translateX: 18 }] },

  priceCard: {
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    marginTop: spacing.lg,
    ...shadows.card,
  },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  priceLabel: { fontSize: 13, color: colors.textSecondary },
  priceValue: { fontSize: 13, color: colors.text, fontWeight: '600' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 6 },

  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: spacing.md,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});

export default RentalDetailScreen;
