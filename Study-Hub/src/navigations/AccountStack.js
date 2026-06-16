import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import MyProfile from '../screens/Accounts/MyProfile';
import Settings from '../screens/Accounts/Settings';
import { COLORS } from '../theme/colors';
const Stack = createStackNavigator();
const AccountStack = () => {
    return (
      <Stack.Navigator>
          <Stack.Screen name="Settings" component={Settings} options={{headerShown: false,}} />
      <Stack.Screen name="MyProfile" component={MyProfile} options={{headerShown: false,}} />
    
    </Stack.Navigator>
    );
  };
  
  export default AccountStack;