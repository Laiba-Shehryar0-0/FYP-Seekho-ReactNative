import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import StudyHome from '../screens/Group Study/StudyHome';
import Main from '../screens/Group Study/Main';
import ChatScreen from '../screens/Group Study/ChatScreen';
import GroupChatScreen from '../screens/Group Study/GroupChatScreen';
import { COLORS } from '../theme/colors';

const Stack = createStackNavigator();


  
const GroupStack = () => {
    
  return (
    <Stack.Navigator>
   
     <Stack.Screen
          name="StudyHome"
          component={StudyHome}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="Main"
          component={Main}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="ChatScreen"
          component={ChatScreen}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="GroupChatScreen"
          component={GroupChatScreen}
          options={{headerShown: false}}
        />
  </Stack.Navigator>
    
  );
};

export default GroupStack;
