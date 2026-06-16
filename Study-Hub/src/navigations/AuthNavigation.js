import 'react-native-gesture-handler';
import React from 'react';
import {CommonActions, NavigationContainer} from '@react-navigation/native';
import AdminLoginScreen from '../../../Admin-Panel/src/screens/AdminLoginScreen';
import AdminBottomTabNavigator from '../../../Admin-Panel/src/navigation/AdminBottomTabNavigator';

import OnboardingScreen from '../screens/Onboarding Screens/OnboardingScreen.js';
import Signup from '../screens/login&SignUp/Signup.js';
import Signin from '../screens/login&SignUp/Signin.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {createStackNavigator} from '@react-navigation/stack';
import ForgotPassword from '../screens/login&SignUp/ForgotPassword.js';
import OPTscreen from '../screens/Onboarding Screens/OPTscreen.js';
import BottomTabNavigation from './BottomTabNavigation'; 
import ResponseScreen from '../screens/Notes&Slides/ResponseScreen.js';
import SlidesScreen1 from '../screens/Notes&Slides/SlidesScreen1.js';
import DifficultyLevelsScreen from '../screens/Quizzes and Assessments/DifficultyLevelsScreen.js';
import QuizHome from '../screens/Quizzes and Assessments/QuizHome.js';
import OptionsScreen from '../screens/Quizzes and Assessments/OptionsScreen.js';
import McqsScreen from '../screens/Quizzes and Assessments/McqsScreen.js';
import SelectTopics from '../screens/Quizzes and Assessments/SelectTopics.js';
import StartQuiz from '../screens/Quizzes and Assessments/StartQuiz.js';
import QuizResultScreen from '../screens/Quizzes and Assessments/QuizResultScreen.js';
import EasyLevelScreen from '../screens/Quizzes and Assessments/EasyLevelScreen.js';
import NumberSelectionScreen from '../screens/Quizzes and Assessments/NumberSelectionScreen.js';
import EasyFeedbackScreen from '../screens/Quizzes and Assessments/EasyFeedbackScreen.js';
import DifficultLevelScreen from '../screens/Quizzes and Assessments/MediumLevelMcqsScreen.js';
import DrawerNavigation from './DrawerNavigation.js';
import Settings from '../screens/Accounts/Settings.js';
import DiscussionHome from '../screens/Discussion Forum/DiscussionHome.js';
import StudyHome from '../screens/Group Study/StudyHome.js';
import GroupChat from '../screens/Group Study/GroupChat.js';
import Main from '../screens/Group Study/Main.js';
import ChatScreen from '../screens/Group Study/ChatScreen.js';
import AiChatBot from '../screens/ChatBot/AiChatBot.js';
import GroupStudySplashScreen from '../screens/Group Study/GroupStudySplashScreen.js';
import UserProfileScreen from '../screens/Profile/UserProfileScreen.js';
import MyProfile from '../screens/Accounts/MyProfile.js';
import EditProfileScreen from '../screens/Accounts/EditProfileScreen.js';
import ChangePassword from '../screens/Accounts/ChangePassword.js';
import Feedback from '../screens/Accounts/Feedback.js';
import Privacy from '../screens/Accounts/Privacy.js';
import HelpRequest from '../screens/Accounts/HelpRequest.js';
import PrivacySettings from '../screens/Accounts/PrivacySettings.js';
import PrivacyPolicyScreen from '../screens/Accounts/PrivacyPolicyScreen.js';
import ChatUserProfile from '../screens/Group Study/ChatUserProfile.js';
import Community from '../screens/Community/Community.js';
import GroupChatScreen from '../screens/Group Study/GroupChatScreen.js';
import CallScreen from '../screens/Call/CallScreen.js';
import MediumLevelMcqsScreen from '../screens/Quizzes and Assessments/MediumLevelMcqsScreen.js';
import { COLORS } from '../theme/colors';

import {useUser} from '../../UserContext';

const Stack = createStackNavigator();
const AuthNavigation = () => {
  const {user} = useUser();
  const [isAppFirstLaunched, setIsAppFirstLaunched] = React.useState(null);

  React.useEffect(() => {
    const checkFirstLaunch = async () => {
      try {
        const appData = await AsyncStorage.getItem('isAppFirstLaunched');
        if (appData === null) {
          setIsAppFirstLaunched(true);
          await AsyncStorage.setItem('isAppFirstLaunched', 'false');
        } else {
          setIsAppFirstLaunched(false);
        }
      } catch (error) {
        console.error('AsyncStorage error: ', error);
      }
    };
    checkFirstLaunch();
  }, []);

  const initialRouteName = user ? 'Bottom' : (isAppFirstLaunched ? 'OnboardingScreen' : 'SignIn');

  return (
    isAppFirstLaunched !== null && (
      <NavigationContainer>
        <Stack.Navigator initialRouteName={initialRouteName}>
          <Stack.Screen
            name="OnboardingScreen"
            component={OnboardingScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen name="Signup" component={Signup} />
          <Stack.Screen
            name="SignIn"
            component={Signin}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPassword}
            options={{headerShown: false}}
          />
         

          <Stack.Screen
            name="OPTscreen"
            component={OPTscreen}
            options={{headerShown: false}}
          />
            <Stack.Screen
            name="Bottom"
            component={BottomTabNavigation}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Drawer"
            component={DrawerNavigation}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Settings"
            component={Settings}
            options={{headerShown: false}}
          />
           <Stack.Screen
            name="Disucssion"
            component={DiscussionHome}
            options={{headerShown: false}}
          />
        <Stack.Screen
            name="StudyHome"
            component={StudyHome}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="GroupChat"
            component={GroupChat}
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
            name="AiChat"
            component={AiChatBot}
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
            name="Feedback"
            component={Feedback}
            options={{headerShown: false}}
          />
              <Stack.Screen
            name="PrivacySettings"
            component={PrivacySettings}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="PrivacyPolicy"
            component={PrivacyPolicyScreen}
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
            name="Community"
            component={Community}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="GroupChatScreen"
            component={GroupChatScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="CallScreen"
            component={CallScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="MediumLevelMcqsScreen"
            component={MediumLevelMcqsScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="DifficultyLevelsScreen"
            component={DifficultyLevelsScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="AdminLogin"
            component={AdminLoginScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="AdminPanel"
            component={AdminBottomTabNavigator}
            options={{headerShown: false}}
          />
        </Stack.Navigator>

      </NavigationContainer>
    )
  );
};

export default AuthNavigation;
