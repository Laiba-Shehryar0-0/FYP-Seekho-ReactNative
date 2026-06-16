import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import ResponseScreen from '../screens/Notes&Slides/ResponseScreen';
import SlidesScreen1 from '../screens/Notes&Slides/SlidesScreen1';
import PDFViewerScreen from '../screens/Notes&Slides/PDFViewerScreen';
import {getFocusedRouteNameFromRoute} from '@react-navigation/native';
import {BottomTabBar} from '@react-navigation/bottom-tabs';
import { COLORS } from '../theme/colors';


const Stack = createStackNavigator();

function getRouteName(route) {
 
  return getFocusedRouteNameFromRoute(route) ?? 'Slides';
}

const SlidesStack = () => {
  return (
    <Stack.Navigator>
    <Stack.Screen name="Slides" component={SlidesScreen1} options={{headerShown: false,}} />
    <Stack.Screen name="ResponseScreen" component={ResponseScreen} options={{headerShown: false,}} />
    <Stack.Screen name="PDFViewer" component={PDFViewerScreen} options={{headerShown: false,}} />
  </Stack.Navigator>
  );
};

export default SlidesStack;
