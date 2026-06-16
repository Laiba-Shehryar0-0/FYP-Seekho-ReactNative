import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Feather from 'react-native-vector-icons/Feather';

import DashboardScreen from '../screens/DashboardScreen';
import StudentsScreen from '../screens/StudentsScreen';
import StudentDetailScreen from '../screens/StudentDetailScreen';
import ActivityLogsScreen from '../screens/ActivityLogsScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import FeedbackScreen from '../screens/FeedbackScreen';

const Tab = createBottomTabNavigator();
const StudentsStack = createStackNavigator();

const COLORS = {
  primary: '#4E8D9C',
  textGray: '#64748b',
  white: '#ffffff',
  border: '#e2e8f0',
};

const StudentsNavigator = () => (
  <StudentsStack.Navigator screenOptions={{ headerShown: false }}>
    <StudentsStack.Screen name="StudentsList" component={StudentsScreen} />
    <StudentsStack.Screen name="StudentDetail" component={StudentDetailScreen} />
  </StudentsStack.Navigator>
);

const TabIcon = ({ name, label, focused, color }) => (
  <View style={tabStyles.iconWrapper}>
    <Feather name={name} size={22} color={color} />
    <Text style={[tabStyles.tabLabel, { color }]}>{label}</Text>
    {focused && <View style={[tabStyles.activeIndicator, { backgroundColor: COLORS.primary }]} />}
  </View>
);

const AdminBottomTabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: tabStyles.tabBar,
      tabBarShowLabel: false,
    }}>
    <Tab.Screen
      name="Home"
      component={DashboardScreen}
      options={{
        tabBarIcon: ({ focused, color }) => (
          <TabIcon name="home" label="Home" focused={focused} color={color} />
        ),
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
      }}
    />
    <Tab.Screen
      name="Students"
      component={StudentsNavigator}
      options={{
        tabBarIcon: ({ focused, color }) => (
          <TabIcon name="users" label="Students" focused={focused} color={color} />
        ),
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
      }}
    />
    <Tab.Screen
      name="Activities"
      component={ActivityLogsScreen}
      options={{
        tabBarIcon: ({ focused, color }) => (
          <TabIcon name="activity" label="Activity" focused={focused} color={color} />
        ),
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
      }}
    />
    <Tab.Screen
      name="Analytics"
      component={AnalyticsScreen}
      options={{
        tabBarIcon: ({ focused, color }) => (
          <TabIcon name="bar-chart-2" label="Analytics" focused={focused} color={color} />
        ),
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
      }}
    />
    <Tab.Screen
      name="Feedback"
      component={FeedbackScreen}
      options={{
        tabBarIcon: ({ focused, color }) => (
          <TabIcon name="message-square" label="Feedback" focused={focused} color={color} />
        ),
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
      }}
    />
  </Tab.Navigator>
);

export default AdminBottomTabNavigator;

const tabStyles = StyleSheet.create({
  tabBar: {
    height: 72,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: 8,
    paddingTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 4,
    gap: 3,
    position: 'relative',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    top: -8,
    width: 20,
    height: 3,
    borderRadius: 2,
  },
});
