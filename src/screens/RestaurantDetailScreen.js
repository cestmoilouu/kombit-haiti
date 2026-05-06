import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radii, spacing, shadows } from '../constants/theme';
import { RESTAURANTS } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';
import { formatHTG } from '../utils/format';

const RestaurantDetailScreen = ({ navigation, route }) => {
  const { t } = useLocale();
  const insets = useSafeAreaInsets();
  const { restaurantId } = route.params;
  const restaurant = RESTAURANTS.find((r) => r.id === restaurantId);

  const [cart, setCart] = useState({}); // itemId -> qty

  const cartTotals = useMemo(() => {
    const items = restaurant.menu.filter((m) => cart[m.id]);
    const subtotal = items.reduce((sum, m) => sum + m.price * cart[m.id], 0);
    const count = items.reduce((sum, m) => sum + cart[m.id], 0);
    return { subtotal, count };
  }, [cart, restaurant.menu]);

  const inc = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const dec = (id) =>
    setCart((c) => {
      const next = { ...c };
      if ((next[id] || 0) <= 1) delete next[id];
      else next[id] = next[id] - 1;
      return next;
    });

  const onCheckout = () => {
    const items = restaurant.menu
      .filter((m) => cart[m.id])
      .map((m) => ({ ...m, qty: cart[m.id] }));
    navigation.navigate('Checkout', {
      restaurant,
      items,
      subtotal: cartTotals.subtotal,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: restaurant.image }} style={styles.hero} />
        <TouchableOpacity
          style={[styles.backBtn, { top: insets.top + spacing.sm }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.body}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaPill}>
              <Ionicons name="star" size={12} color={colors.warning} />
              <Text style={styles.metaText}>{restaurant.rating.toFixed(1)}</Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
              <Text style={styles.metaText}>{restaurant.eta}</Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="bicycle-outline" size={12} color={colors.textSecondary} />
              <Text style={styles.metaText}>{formatHTG(restaurant.deliveryFee)}</Text>
            </View>
          </View>

          <View style={styles.tagRow}>
            {restaurant.tags?.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.menuTitle}>Menu</Text>
          {restaurant.menu.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <View key={item.id} style={styles.menuItem}>
                <View style={{ flex: 1, paddingRight: spacing.md }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDesc}>{item.desc}</Text>
                  <Text style={styles.itemPrice}>{formatHTG(item.price)}</Text>
                </View>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                {qty === 0 ? (
                  <TouchableOpacity onPress={() => inc(item.id)} style={styles.addBtn}>
                    <Ionicons name="add" size={20} color={colors.food} />
                  </TouchableOpacity>
                ) : (
                  <View style={styles.qtyBox}>
                    <TouchableOpacity onPress={() => dec(item.id)} style={styles.qtyBtn}>
                      <Ionicons name="remove" size={16} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{qty}</Text>
                    <TouchableOpacity onPress={() => inc(item.id)} style={styles.qtyBtn}>
                      <Ionicons name="add" size={16} color="#fff" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {cartTotals.count > 0 ? (
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onCheckout}
          style={[styles.cartBar, { paddingBottom: insets.bottom + spacing.md }]}
        >
          <View style={styles.cartLeft}>
            <View style={styles.cartCount}>
              <Text style={styles.cartCountText}>{cartTotals.count}</Text>
            </View>
            <Text style={styles.cartLabel}>View cart</Text>
          </View>
          <Text style={styles.cartPrice}>{formatHTG(cartTotals.subtotal)}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { width: '100%', height: 220, backgroundColor: colors.border },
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
  name: { fontSize: 24, fontWeight: '800', color: colors.text },
  cuisine: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  metaRow: { flexDirection: 'row', marginTop: spacing.md },
  metaPill: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: radii.full,
    marginRight: 8,
    ...shadows.card,
  },
  metaText: { marginLeft: 4, fontSize: 12, color: colors.text, fontWeight: '600' },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md },
  tag: {
    backgroundColor: colors.food + '11',
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: radii.full,
    marginRight: 6, marginBottom: 6,
  },
  tagText: { fontSize: 11, color: colors.food, fontWeight: '600' },
  menuTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.md },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    marginBottom: spacing.sm,
    ...shadows.card,
  },
  itemName: { fontSize: 15, fontWeight: '700', color: colors.text },
  itemDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: '700', color: colors.food, marginTop: 6 },
  itemImage: { width: 72, height: 72, borderRadius: radii.md, backgroundColor: colors.border },
  addBtn: {
    position: 'absolute',
    right: 8, bottom: 8,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: colors.food,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBox: {
    position: 'absolute',
    right: 8, bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.food,
    borderRadius: 16,
    paddingHorizontal: 4,
    height: 32,
  },
  qtyBtn: {
    width: 24, height: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyText: { color: '#fff', fontWeight: '700', minWidth: 18, textAlign: 'center' },

  cartBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: colors.food,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartLeft: { flexDirection: 'row', alignItems: 'center' },
  cartCount: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: radii.sm,
    marginRight: spacing.sm,
  },
  cartCountText: { color: '#fff', fontWeight: '800' },
  cartLabel: { color: '#fff', fontWeight: '700', fontSize: 15 },
  cartPrice: { color: '#fff', fontWeight: '800', fontSize: 16 },
});

export default RestaurantDetailScreen;
