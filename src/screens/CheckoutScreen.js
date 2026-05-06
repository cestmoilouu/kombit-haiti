import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';
import { formatHTG } from '../utils/format';

const PAYMENTS = [
  { id: 'moncash', label: 'MonCash', icon: 'phone-portrait', color: '#E30613' },
  { id: 'natcash', label: 'NatCash', icon: 'phone-portrait-outline', color: '#0066B2' },
  { id: 'card', label: 'Credit / Debit card', icon: 'card', color: colors.primary },
  { id: 'cash', label: 'Cash on delivery', icon: 'cash', color: colors.success },
];

const CheckoutScreen = ({ navigation, route }) => {
  const { t } = useLocale();
  const { restaurant, items, subtotal } = route.params;
  const [payment, setPayment] = useState('moncash');
  const [address, setAddress] = useState('Champ de Mars, Port-au-Prince');

  const deliveryFee = restaurant.deliveryFee;
  const serviceFee = 50;
  const total = subtotal + deliveryFee + serviceFee;

  const onPlace = () => {
    Alert.alert(
      'Order placed! 🎉',
      `${restaurant.name} is preparing your food. ETA: ${restaurant.eta}.`,
      [{ text: 'OK', onPress: () => navigation.popToTop() }]
    );
  };

  return (
    <View style={styles.container}>
      <Header title={t('checkout')} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Restaurant */}
        <View style={styles.card}>
          <Text style={styles.section}>From</Text>
          <Text style={styles.restName}>{restaurant.name}</Text>
          <Text style={styles.restEta}>{restaurant.eta} · {restaurant.cuisine}</Text>
        </View>

        {/* Items */}
        <View style={styles.card}>
          <Text style={styles.section}>Your order</Text>
          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={styles.itemQty}>{item.qty}×</Text>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{formatHTG(item.price * item.qty)}</Text>
            </View>
          ))}
        </View>

        {/* Address */}
        <View style={styles.card}>
          <Text style={styles.section}>Deliver to</Text>
          <View style={styles.addressRow}>
            <Ionicons name="location" size={20} color={colors.primary} />
            <Text style={styles.addressText}>{address}</Text>
            <TouchableOpacity onPress={() => setAddress('Pétion-Ville, Place St-Pierre')}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment */}
        <View style={styles.card}>
          <Text style={styles.section}>{t('paymentMethods')}</Text>
          {PAYMENTS.map((p) => {
            const active = payment === p.id;
            return (
              <TouchableOpacity
                key={p.id}
                onPress={() => setPayment(p.id)}
                style={[styles.payRow, active && { borderColor: colors.primary, backgroundColor: colors.primary + '08' }]}
                activeOpacity={0.85}
              >
                <View style={[styles.payIcon, { backgroundColor: p.color + '22' }]}>
                  <Ionicons name={p.icon} size={18} color={p.color} />
                </View>
                <Text style={styles.payLabel}>{p.label}</Text>
                <View style={[styles.radio, active && { borderColor: colors.primary }]}>
                  {active ? <View style={styles.radioInner} /> : null}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Totals */}
        <View style={styles.card}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>{t('subtotal')}</Text>
            <Text style={styles.totalValue}>{formatHTG(subtotal)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>{t('deliveryFee')}</Text>
            <Text style={styles.totalValue}>{formatHTG(deliveryFee)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Service fee</Text>
            <Text style={styles.totalValue}>{formatHTG(serviceFee)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { fontWeight: '800', color: colors.text }]}>{t('total')}</Text>
            <Text style={[styles.totalValue, { fontSize: 18, fontWeight: '800', color: colors.text }]}>
              {formatHTG(total)}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title={`${t('placeOrder')} · ${formatHTG(total)}`} variant="accent" onPress={onPlace} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  card: {
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  section: { fontSize: 12, color: colors.textMuted, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 },
  restName: { fontSize: 16, fontWeight: '700', color: colors.text },
  restEta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },

  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  itemQty: { width: 28, fontSize: 14, fontWeight: '700', color: colors.primary },
  itemName: { flex: 1, fontSize: 14, color: colors.text },
  itemPrice: { fontSize: 14, color: colors.text, fontWeight: '600' },

  addressRow: { flexDirection: 'row', alignItems: 'center' },
  addressText: { flex: 1, marginLeft: 10, fontSize: 14, color: colors.text },
  changeText: { color: colors.primary, fontWeight: '700', fontSize: 13 },

  payRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
    marginBottom: 6,
  },
  payIcon: {
    width: 36, height: 36, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  payLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  radioInner: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: colors.primary,
  },

  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  totalLabel: { fontSize: 14, color: colors.textSecondary },
  totalValue: { fontSize: 14, color: colors.text, fontWeight: '600' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 6 },

  footer: {
    padding: spacing.md,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});

export default CheckoutScreen;
