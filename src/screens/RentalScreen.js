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
import RentalCard from '../components/RentalCard';
import { colors, radii, spacing } from '../constants/theme';
import { RENTAL_CARS, RENTAL_MOTOS } from '../data/mockData';
import { useLocale } from '../i18n/LocaleContext';

const RentalScreen = ({ navigation }) => {
  const { t } = useLocale();
  const [tab, setTab] = useState('car'); // car | moto

  const data = useMemo(() => (tab === 'car' ? RENTAL_CARS : RENTAL_MOTOS), [tab]);

  return (
    <View style={styles.container}>
      <Header title={t('serviceRentalTitle')} subtitle={t('rentalsHello')} onBack={() => navigation.goBack()} />

      {/* Tab switch */}
      <View style={styles.tabsWrap}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setTab('car')}
          style={[styles.tab, tab === 'car' && styles.tabActive]}
        >
          <Ionicons name="car-sport" size={18} color={tab === 'car' ? '#fff' : colors.text} />
          <Text style={[styles.tabText, tab === 'car' && styles.tabTextActive]}>{t('rentalCars')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setTab('moto')}
          style={[styles.tab, tab === 'moto' && styles.tabActive]}
        >
          <Ionicons name="bicycle" size={18} color={tab === 'moto' ? '#fff' : colors.text} />
          <Text style={[styles.tabText, tab === 'moto' && styles.tabTextActive]}>{t('rentalMotos')}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: spacing.md }}>
            <RentalCard
              item={item}
              kind={tab}
              onPress={() => navigation.navigate('RentalDetail', { itemId: item.id, kind: tab })}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  tabsWrap: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: spacing.md,
    borderRadius: radii.md,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: radii.sm,
  },
  tabActive: {
    backgroundColor: colors.rental,
  },
  tabText: { marginLeft: 6, color: colors.text, fontWeight: '700', fontSize: 14 },
  tabTextActive: { color: '#fff' },
  list: { paddingBottom: spacing.xl },
});

export default RentalScreen;
