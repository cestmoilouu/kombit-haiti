import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, shadows } from '../constants/theme';
import { formatHTG } from '../utils/format';

const RestaurantCard = ({ restaurant, onPress }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.card}>
    <Image source={{ uri: restaurant.image }} style={styles.image} />
    <View style={styles.body}>
      <View style={styles.row}>
        <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
        <View style={styles.rating}>
          <Ionicons name="star" size={12} color={colors.warning} />
          <Text style={styles.ratingText}>{restaurant.rating.toFixed(1)}</Text>
        </View>
      </View>
      <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
          <Text style={styles.metaText}>{restaurant.eta}</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="bicycle-outline" size={12} color={colors.textSecondary} />
          <Text style={styles.metaText}>{formatHTG(restaurant.deliveryFee)}</Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...shadows.card,
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: colors.border,
  },
  body: { padding: spacing.md },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.text },
  cuisine: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.sm,
  },
  ratingText: { fontSize: 12, color: colors.warning, fontWeight: '700', marginLeft: 3 },
  metaRow: { flexDirection: 'row', marginTop: 8 },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  metaText: { fontSize: 12, color: colors.textSecondary, marginLeft: 4 },
});

export default RestaurantCard;
