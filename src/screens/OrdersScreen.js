import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { ORDER_HISTORY } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';
import { formatHTG } from '../utils/format';

const TYPE_META = {
  ride: { color: colors.primary, icon: 'car-sport' },
  food: { color: colors.food, icon: 'fast-food' },
  rental: { color: colors.rental, icon: 'key' },
};

const OrdersScreen = () => {
  const { t } = useLocale();
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return ORDER_HISTORY;
    return ORDER_HISTORY.filter((o) => o.type === filter);
  }, [filter]);

  return (
    <View style={styles.container}>
      <Header title={t('ordersTitle')} />

      <View style={styles.tabs}>
        <Tab label="All" active={filter === 'all'} onPress={() => setFilter('all')} />
        <Tab label="Rides" active={filter === 'ride'} onPress={() => setFilter('ride')} />
        <Tab label="Food" active={filter === 'food'} onPress={() => setFilter('food')} />
        <Tab label="Rentals" active={filter === 'rental'} onPress={() => setFilter('rental')} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(o) => o.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const meta = TYPE_META[item.type];
          return (
            <TouchableOpacity activeOpacity={0.85} style={styles.card}>
              <View style={[styles.iconBox, { backgroundColor: meta.color + '22' }]}>
                <Ionicons name={meta.icon} size={20} color={meta.color} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
                <Text style={styles.date}>{item.date} · {item.status}</Text>
              </View>
              <Text style={styles.amount}>{formatHTG(item.amount)}</Text>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>{t('noOrders')}</Text>
          </View>
        }
      />
    </View>
  );
};

const Tab = ({ label, active, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.85}
    style={[styles.tab, active && styles.tabActive]}
  >
    <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderRadius: radii.full,
    marginHorizontal: 4,
    ...shadows.card,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: { fontSize: 12, fontWeight: '700', color: colors.text },
  tabTextActive: { color: '#fff' },

  list: { padding: spacing.md, paddingBottom: spacing.xl },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    marginBottom: spacing.sm,
    ...shadows.card,
  },
  iconBox: {
    width: 44, height: 44, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 14, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  date: { fontSize: 11, color: colors.textMuted, marginTop: 4 },
  amount: { fontSize: 15, fontWeight: '800', color: colors.text },

  empty: { alignItems: 'center', paddingVertical: spacing.xxl },
  emptyText: { color: colors.textSecondary, marginTop: spacing.sm },
});

export default OrdersScreen;
