import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/HomeScreen/Home';
import Ionicons from '@react-native-vector-icons/ionicons';
import { COLORS } from '../constants/color';
import { moderateScaleSize } from '../utils/responsive';
import Cart from '../screens/HomeScreen/Cart';
import Wishlist from '../screens/HomeScreen/Wishlist';
import Profile from '../screens/HomeScreen/Profile';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: COLORS.primaryColor,
        tabBarInactiveTintColor: COLORS.inputColor,

        tabBarStyle: {
          height: moderateScaleSize(65),
          paddingBottom: moderateScaleSize(8),
          paddingTop: moderateScaleSize(8),
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 8,
        },

        tabBarLabelStyle: {
          fontSize: moderateScaleSize(12),
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        options={{
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <Ionicons
                name={focused ? 'home-sharp' : 'home-outline'}
                color={color}
                size={size}
              />
            );
          },
        }}
        name="Home"
        component={Home}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <Ionicons
                name={focused ? 'cart' : 'cart-outline'}
                color={color}
                size={size}
              />
            );
          },
        }}
        name="Cart"
        component={Cart}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <Ionicons
                name={focused ? 'heart' : 'heart-outline'}
                color={color}
                size={size}
              />
            );
          },
        }}
        name="Wishlist"
        component={Wishlist}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused, size, color }) => {
            return (
              <Ionicons
                name={focused ? 'person' : 'person-outline'}
                size={size}
                color={color}
              />
            );
          },
        }}
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({});
