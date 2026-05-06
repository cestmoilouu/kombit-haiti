import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';

import RideScreen from '../screens/RideScreen';
import RideConfirmScreen from '../screens/RideConfirmScreen';

import FoodScreen from '../screens/FoodScreen';
import RestaurantDetailScreen from '../screens/RestaurantDetailScreen';
import CheckoutScreen from '../screens/CheckoutScreen';

import RentalScreen from '../screens/RentalScreen';
import RentalDetailScreen from '../screens/RentalDetailScreen';

import { colors } from '../constants/theme';
import { useLocale } from '../i18n/LocaleContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="Ride" component={RideScreen} />
    <Stack.Screen name="RideConfirm" component={RideConfirmScreen} />
    <Stack.Screen name="Food" component={FoodScreen} />
    <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} />
    <Stack.Screen name="Rental" component={RentalScreen} />
    <Stack.Screen name="RentalDetail" component={RentalDetailScreen} />
  </Stack.Navigator>
);

const TabNavigator = () => {
  const { t } = useLocale();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) => {
          let icon = 'home';
          if (route.name === 'Home') icon = focused ? 'home' : 'home-outline';
          if (route.name === 'Map') icon = focused ? 'map' : 'map-outline';
          if (route.name === 'Orders') icon = focused ? 'receipt' : 'receipt-outline';
          if (route.name === 'Profile') icon = focused ? 'person' : 'person-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ title: t('tabHome') }} />
      <Tab.Screen name="Map" component={MapScreen} options={{ title: t('tabMap') }} />
      <Tab.Screen name="Orders" component={OrdersScreen} options={{ title: t('tabOrders') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t('tabProfile') }} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
