import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import Settings from '../screens/Accounts/Settings';
import DiscussionHome from '../screens/Discussion Forum/DiscussionHome';
import StudyHome from '../screens/Group Study/StudyHome';
import GroupChat from '../screens/Group Study/GroupChat';
import Community from '../screens/Community/Community';
import { COLORS } from '../theme/colors';

const Drawer = createDrawerNavigator();

function DrawerNavigation() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{
          drawerStyle: {
            backgroundColor: COLORS.primaryLight,
          },
          drawerLabelStyle: {
            fontWeight: 'bold',
            fontSize: 15,
            color: COLORS.primaryDeep2,
          },
          drawerActiveTintColor: COLORS.primary,
          drawerInactiveTintColor: COLORS.primaryDeep2,
        }}>
        <Drawer.Screen name="Settings" component={Settings} />
        <Drawer.Screen name="DiscussionHome" component={DiscussionHome} />
        <Drawer.Screen name="StudyHome" component={StudyHome} />
        <Drawer.Screen name="GroupChat" component={GroupChat} />
        <Drawer.Screen name="Community" component={Community} />



       
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
export default DrawerNavigation;
