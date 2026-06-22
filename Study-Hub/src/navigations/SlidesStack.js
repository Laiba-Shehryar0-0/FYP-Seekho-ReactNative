import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SlidesScreen1 from '../screens/Notes&Slides/SlidesScreen1';
import ResponseScreen from '../screens/Notes&Slides/ResponseScreen';

const Stack = createStackNavigator();

const SlidesStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Slides" component={SlidesScreen1} options={{headerShown: false}} />
    <Stack.Screen name="ResponseScreen" component={ResponseScreen} options={{headerShown: false}} />
  </Stack.Navigator>
);

export default SlidesStack;
