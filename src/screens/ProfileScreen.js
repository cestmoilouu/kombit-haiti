import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';

const PROFILE = {
  name: 'Lou Cestmoi',
  email: 'cestmoilouu@gmail.com',
  phone: '+509 38 22 11 99',
  rides: 24,
  orders: 18,
  rentals: 3,
};

const Row = ({ icon, color, label, value, onPress, last }) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={onPress}
    style={[styles.row, last && { borderBottomWidth: 0 }]}
  >
    <View style={[styles.rowIcon, { backgroundColor: color + '22' }]}>
      <Ionicons name={icon} size={18} color={color} />
    </View>
    <Text style={styles.rowLabel}>{label}</Text>
    {value ? <Text style={styles.rowValue}>{value}</Text> : null}
    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const { t } = useLocale();

  return (
    <View style={styles.container}>
      <Header title={t('profileTitle')} />

      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }} showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>L</Text>
          </View>
          <Text style={styles.name}>{PROFILE.name}</Text>
          <Text style={styles.email}>{PROFILE.email}</Text>
          <Text style={styles.email}>{PROFILE.phone}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{PROFILE.rides}</Text>
              <Text style={styles.statLabel}>Rides</Text>
            </View>
            <View style={[styles.stat, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: colors.border }]}>
              <Text style={styles.statValue}>{PROFILE.orders}</Text>
              <Text style={styles.statLabel}>Food orders</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{PROFILE.rentals}</Text>
              <Text style={styles.statLabel}>Rentals</Text>
            </View>
          </View>
        </View>

        <Text style={styles.section}>{t('paymentMethods')}</Text>
        <View style={styles.cardGroup}>
          <Row icon="phone-portrait" color="#E30613" label={t('paymentMonCash')} value="•••• 1199" />
          <Row icon="phone-portrait-outline" color="#0066B2" label={t('paymentNatCash')} value="•••• 4477" />
          <Row icon="card" color={colors.primary} label={t('paymentCard')} value="Visa •••• 8842" />
          <Row icon="cash" color={colors.success} label={t('paymentCash')} last />
        </View>

        <Text style={styles.section}>{t('addresses')}</Text>
        <View style={styles.cardGroup}>
          <Row icon="home" color={colors.taptap} label="Home" value="Champ de Mars" />
          <Row icon="briefcase" color={colors.moto} label="Work" value="Pétion-Ville" last />
        </View>

        <Text style={styles.section}>{t('settings')}</Text>
        <View style={styles.cardGroup}>
          <Row icon="language" color={colors.primary} label={t('language')} value="English" />
          <Row icon="notifications" color={colors.warning} label="Notifications" />
          <Row icon="lock-closed" color={colors.error} label="Privacy & Security" />
          <Row icon="help-circle" color={colors.rental} label={t('help')} last />
        </View>

        <TouchableOpacity style={styles.signOut}>
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Text style={styles.signOutText}>{t('signOut')}</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Kombit v1.0.0 · Made with ❤️ in Ayiti</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  profileCard: {
    backgroundColor: '#fff',
    margin: spacing.md,
    padding: spacing.lg,
    borderRadius: radii.lg,
    alignItems: 'center',
    ...shadows.card,
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: '800' },
  name: { fontSize: 18, fontWeight: '800', color: colors.text },
  email: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },

  statsRow: {
    flexDirection: 'row',
    width: '100%',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },

  section: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  cardGroup: {
    backgroundColor: '#fff',
    marginHorizontal: spacing.md,
    borderRadius: radii.md,
    overflow: 'hidden',
    ...shadows.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowIcon: {
    width: 36, height: 36, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowLabel: { flex: 1, fontSize: 14, color: colors.text, fontWeight: '600' },
  rowValue: { fontSize: 13, color: colors.textSecondary, marginRight: spacing.sm },

  signOut: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    margin: spacing.md,
    paddingVertical: 14,
    borderRadius: radii.md,
    ...shadows.card,
  },
  signOutText: { color: colors.error, fontWeight: '700', marginLeft: 8 },
  version: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
});

export default ProfileScreen;
