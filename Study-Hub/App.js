import 'react-native-gesture-handler';
import React from 'react';
import {View, ActivityIndicator, LogBox} from 'react-native';

LogBox.ignoreAllLogs();
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import AuthNavigation from './src/navigations/AuthNavigation';
import {UserProvider, useUser} from './UserContext';

const Stack = createStackNavigator();

const AppContent = () => {
  const {authLoading} = useUser();

  if (authLoading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff'}}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return <AuthNavigation />;
};

const App = () => {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
};

export default App;
