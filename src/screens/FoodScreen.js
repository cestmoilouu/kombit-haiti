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
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import RestaurantCard from '../components/RestaurantCard';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { RESTAURANTS, FOOD_CATEGORIES } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';

const FoodScreen = ({ navigation }) => {
  const { t } = useLocale();
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState(null);

  const filtered = useMemo(() => {
    let list = RESTAURANTS;
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.tags?.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    if (activeCat) {
      list = list.filter((r) => r.cuisine.toLowerCase().includes(activeCat.toLowerCase()));
    }
    return list;
  }, [query, activeCat]);

  return (
    <View style={styles.container}>
      <Header title={t('serviceFoodTitle')} subtitle={t('foodHello')} onBack={() => navigation.goBack()} />

      <FlatList
        data={filtered}
        keyExtractor={(r) => r.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            {/* Search */}
            <View style={styles.searchBar}>
              <Ionicons name="search" size={18} color={colors.textSecondary} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={t('searchFood')}
                placeholderTextColor={colors.textMuted}
                style={styles.searchInput}
              />
              {query ? (
                <TouchableOpacity onPress={() => setQuery('')}>
                  <Ionicons name="close-circle" size={18} color={colors.textMuted} />
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Categories */}
            <Text style={styles.sectionTitle}>{t('categories')}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catScroll}
            >
              {FOOD_CATEGORIES.map((c) => {
                const active = activeCat === c.name;
                return (
                  <TouchableOpacity
                    key={c.id}
                    activeOpacity={0.8}
                    onPress={() => setActiveCat(active ? null : c.name)}
                    style={[styles.cat, active && { borderColor: colors.food, backgroundColor: colors.food + '11' }]}
                  >
                    <Text style={styles.catEmoji}>{c.emoji}</Text>
                    <Text style={[styles.catLabel, active && { color: colors.food }]}>{c.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={styles.sectionTitle}>{t('nearYou')}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: spacing.md }}>
            <RestaurantCard
              restaurant={item}
              onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item.id })}
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="restaurant-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>No restaurants match your search</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { paddingBottom: spacing.xl },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: spacing.md,
    paddingHorizontal: spacing.md,
    height: 48,
    borderRadius: radii.md,
    ...shadows.card,
  },
  searchInput: { flex: 1, marginLeft: 10, color: colors.text, fontSize: 14 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  catScroll: { paddingHorizontal: spacing.md, paddingBottom: 4 },
  cat: {
    minWidth: 80,
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginRight: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...shadows.card,
  },
  catEmoji: { fontSize: 22, marginBottom: 4 },
  catLabel: { fontSize: 12, fontWeight: '600', color: colors.text },
  empty: { alignItems: 'center', paddingVertical: spacing.xxl },
  emptyText: { color: colors.textSecondary, marginTop: spacing.sm },
});

export default FoodScreen;
