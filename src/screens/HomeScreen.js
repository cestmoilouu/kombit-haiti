import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ServiceTile from '../components/ServiceTile';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import { greetingKey } from '../utils/format';
import { RESTAURANTS } from '../data/mockData';

const HomeScreen = ({ navigation }) => {
  const { t } = useLocale();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Blue header banner */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>{t(greetingKey())}, Lou 👋</Text>
            <Text style={styles.tagline}>{t('tagline')}</Text>
          </View>
          <TouchableOpacity style={styles.avatarBtn} onPress={() => navigation.navigate('Profile')}>
            <Ionicons name="person" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Quick search bar */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Ride')}
          style={styles.searchBar}
        >
          <Ionicons name="search" size={18} color={colors.textSecondary} />
          <Text style={styles.searchText}>{t('whereTo')}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Primary service - Ride */}
        <View style={{ paddingHorizontal: spacing.md, marginTop: -spacing.lg }}>
          <ServiceTile
            large
            title={t('serviceRideTitle')}
            subtitle={t('serviceRideSubtitle')}
            icon="car"
            color={colors.primary}
            onPress={() => navigation.navigate('Ride')}
          />
        </View>

        {/* Secondary services row */}
        <View style={styles.serviceRow}>
          <ServiceTile
            title={t('serviceFoodTitle')}
            subtitle={t('serviceFoodSubtitle')}
            icon="fast-food"
            color={colors.food}
            onPress={() => navigation.navigate('Food')}
          />
          <View style={{ width: spacing.md }} />
          <ServiceTile
            title={t('serviceRentalTitle')}
            subtitle={t('serviceRentalSubtitle')}
            icon="key"
            color={colors.rental}
            onPress={() => navigation.navigate('Rental')}
          />
        </View>

        <View style={styles.serviceRow}>
          <ServiceTile
            title={t('serviceMapTitle')}
            subtitle={t('serviceMapSubtitle')}
            icon="map"
            color={colors.taxi}
            onPress={() => navigation.getParent()?.navigate('Map')}
          />
          <View style={{ width: spacing.md }} />
          <View style={{ flex: 1 }} />
        </View>

        {/* Vehicle types quick-pick */}
        <Text style={styles.sectionTitle}>Choose a vehicle</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.vehicleScroll}>
          <VehicleQuickCard
            icon="bus"
            label="Taptap"
            sub="From 25 HTG"
            color={colors.taptap}
            onPress={() => navigation.navigate('Ride', { type: 'taptap' })}
          />
          <VehicleQuickCard
            icon="bicycle"
            label="Moto-Taxi"
            sub="From 100 HTG"
            color={colors.moto}
            onPress={() => navigation.navigate('Ride', { type: 'moto' })}
          />
          <VehicleQuickCard
            icon="car-sport"
            label="Taxi"
            sub="From 300 HTG"
            color={colors.taxi}
            onPress={() => navigation.navigate('Ride', { type: 'taxi' })}
          />
        </ScrollView>

        {/* Popular restaurants */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>{t('popular')}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Food')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularScroll}>
          {RESTAURANTS.slice(0, 4).map((r) => (
            <TouchableOpacity
              key={r.id}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: r.id })}
              style={styles.popularCard}
            >
              <Image source={{ uri: r.image }} style={styles.popularImage} />
              <Text style={styles.popularName} numberOfLines={1}>{r.name}</Text>
              <Text style={styles.popularCuisine}>{r.cuisine}</Text>
              <View style={styles.popularRating}>
                <Ionicons name="star" size={11} color={colors.warning} />
                <Text style={styles.popularRatingText}>{r.rating.toFixed(1)}</Text>
                <Text style={styles.popularEta}> · {r.eta}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Promo banner */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate('Rental')}
          style={styles.promo}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.promoEyebrow}>WEEKEND DEAL</Text>
            <Text style={styles.promoTitle}>Rent a moto from{'\n'}1,000 HTG / day</Text>
            <Text style={styles.promoSub}>Helmet & insurance included</Text>
          </View>
          <Ionicons name="bicycle" size={64} color="rgba(255,255,255,0.85)" />
        </TouchableOpacity>

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </View>
  );
};

const VehicleQuickCard = ({ icon, label, sub, color, onPress }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[quickStyles.card, { borderColor: color }]}>
    <View style={[quickStyles.iconWrap, { backgroundColor: color + '22' }]}>
      <Ionicons name={icon} size={22} color={color} />
    </View>
    <Text style={quickStyles.label}>{label}</Text>
    <Text style={quickStyles.sub}>{sub}</Text>
  </TouchableOpacity>
);

const quickStyles = StyleSheet.create({
  card: {
    width: 130,
    padding: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    marginRight: spacing.md,
    ...shadows.card,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: { fontSize: 14, fontWeight: '700', color: colors.text },
  sub: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 18, fontWeight: '700', color: '#fff' },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  avatarBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center',
  },
  searchBar: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: spacing.md,
    height: 50,
    borderRadius: radii.md,
    ...shadows.card,
  },
  searchText: { marginLeft: 10, color: colors.textSecondary, fontSize: 14 },
  scroll: { paddingTop: spacing.md, paddingBottom: spacing.xl },
  serviceRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  seeAll: { color: colors.primary, fontWeight: '600', fontSize: 13, marginTop: spacing.lg },
  vehicleScroll: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  popularScroll: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  popularCard: {
    width: 180,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginRight: spacing.md,
    ...shadows.card,
  },
  popularImage: { width: '100%', height: 100, backgroundColor: colors.border },
  popularName: { fontSize: 14, fontWeight: '700', color: colors.text, paddingHorizontal: 10, paddingTop: 8 },
  popularCuisine: { fontSize: 12, color: colors.textSecondary, paddingHorizontal: 10 },
  popularRating: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10,
    marginTop: 4,
  },
  popularRatingText: { fontSize: 12, color: colors.warning, fontWeight: '700', marginLeft: 3 },
  popularEta: { fontSize: 11, color: colors.textSecondary },
  promo: {
    margin: spacing.md,
    marginTop: spacing.lg,
    backgroundColor: colors.accent,
    padding: spacing.lg,
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.card,
  },
  promoEyebrow: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  promoTitle: { color: '#fff', fontSize: 18, fontWeight: '800', lineHeight: 24 },
  promoSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 6 },
});

export default HomeScreen;
