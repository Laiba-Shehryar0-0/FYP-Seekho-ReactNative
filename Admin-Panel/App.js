import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AdminLoginScreen from './src/screens/AdminLoginScreen';
import AdminBottomTabNavigator from './src/navigation/AdminBottomTabNavigator';

const Stack = createStackNavigator();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="AdminLogin" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
      <Stack.Screen name="AdminPanel" component={AdminBottomTabNavigator} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;
