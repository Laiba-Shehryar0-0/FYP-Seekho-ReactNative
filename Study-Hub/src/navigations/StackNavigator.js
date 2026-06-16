// Navigation.js
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import QuizHome from '../screens/Quizzes and Assessments/QuizHome';
import OptionsScreen from '../screens/Quizzes and Assessments/OptionsScreen';
import SelectTopics from '../screens/Quizzes and Assessments/SelectTopics';
import StartQuiz from '../screens/Quizzes and Assessments/StartQuiz';
import NumberSelectionScreen from '../screens/Quizzes and Assessments/NumberSelectionScreen';
import EasyLevelScreen from '../screens/Quizzes and Assessments/EasyLevelScreen';
import DifficultyLevelsScreen from '../screens/Quizzes and Assessments/DifficultyLevelsScreen';
import McqsScreen from '../screens/Quizzes and Assessments/McqsScreen';
import QuizResultScreen from '../screens/Quizzes and Assessments/QuizResultScreen';
import Signup from '../screens/login&SignUp/Signup';
import OnboardingScreen from '../screens/Onboarding Screens/OnboardingScreen';
import EasyFeedbackScreen from '../screens/Quizzes and Assessments/EasyFeedbackScreen';
import DifficultLevelScreen from '../screens/Quizzes and Assessments/MediumLevelMcqsScreen';
import DifficultLevelFeedbackScreen from '../screens/Quizzes and Assessments/MediumLevelFeedbackScreen';
import Settings from '../screens/Accounts/Settings';
import StudyHome from '../screens/Group Study/StudyHome';
import Main from '../screens/Group Study/Main';
import ChatScreen from '../screens/Group Study/ChatScreen';
import GroupStudySplashScreen from '../screens/Group Study/GroupStudySplashScreen';
import UserProfileScreen from '../screens/Profile/UserProfileScreen';
import MyProfile from '../screens/Accounts/MyProfile';
import EditProfileScreen from '../screens/Accounts/EditProfileScreen';
import ChangePassword from '../screens/Accounts/ChangePassword';
import PrivacySettings from '../screens/Accounts/PrivacySettings';
import HelpRequest from '../screens/Accounts/HelpRequest';
import ChatUserProfile from '../screens/Group Study/ChatUserProfile';
import GroupChatScreen from '../screens/Group Study/GroupChatScreen';
import MediumLevelMcqsScreen from '../screens/Quizzes and Assessments/MediumLevelMcqsScreen';
import MediumLevelFeedbackScreen from '../screens/Quizzes and Assessments/MediumLevelFeedbackScreen';
import { COLORS } from '../theme/colors';
const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    
      <Stack.Navigator>
        <Stack.Screen
          name="QuizzHome"
          component={QuizHome}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="DifficultyLevelsScreen"
          component={DifficultyLevelsScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="OptionsScreen"
          component={OptionsScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="McqsScreen"
          component={McqsScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SelectTopics"
          component={SelectTopics}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="StartQuiz"
          component={StartQuiz}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="QuizResultScreen"
          component={QuizResultScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EasyLevelScreen"
          component={EasyLevelScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NumberSelectionScreen"
          component={NumberSelectionScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
<Stack.Screen
          name="EasyFeedbackScreen"
          component={EasyFeedbackScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="DifficultLevelScreen"
          component={DifficultLevelScreen}
          options={{headerShown: false}}
        />
           <Stack.Screen
          name="MediumLevelFeedbackScreen"
          component={MediumLevelFeedbackScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Settings"
          component={Settings}
          options={{headerShown: false}}
        />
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
          name="GroupStudySplashScreen"
          component={GroupStudySplashScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="UserProfileScreen"
          component={UserProfileScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="MyProfile"
          component={MyProfile}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EditProfileScreen"
          component={EditProfileScreen}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="ChangePassword"
          component={ChangePassword}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="PrivacySettings"
          component={PrivacySettings}
          options={{headerShown: false}}
        />
         <Stack.Screen
          name="HelpRequest"
          component={HelpRequest}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ChatUserProfile"
          component={ChatUserProfile}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="GroupChatScreen"
          component={GroupChatScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="MediumLevelMcqsScreen"
          component={MediumLevelMcqsScreen}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    
  );
};

export default StackNavigator;
