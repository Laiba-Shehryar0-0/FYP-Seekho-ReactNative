import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import DiscussionHome from '../screens/Discussion Forum/DiscussionHome';
import ForumScreen from '../screens/Discussion Forum/ForumScreen';
import ExploreForums from '../screens/Discussion Forum/ExploreForums';
import TrendingPosts from '../screens/Discussion Forum/TrendingPosts';
import { COLORS } from '../theme/colors';

const Stack = createStackNavigator();


  
const DiscussionStack = () => {
    
  return (
    <Stack.Navigator>
    <Stack.Screen
      name="DiscussionHome"
      component={DiscussionHome}
      options={{headerShown: false}}
    />
  
    <Stack.Screen
      name="ForumScreen"
      component={ForumScreen}
      options={{headerShown: false}}
    />
    <Stack.Screen
      name="ExploreForums"
      component={ExploreForums}
      options={{headerShown: false}}
    />
    <Stack.Screen
      name="TrendingPosts"
      component={TrendingPosts}
      options={{headerShown: false}}
    />
  
  </Stack.Navigator>
    
  );
};

export default DiscussionStack;
