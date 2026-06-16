import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import QuizHome from '../screens/Quizzes and Assessments/QuizHome';
import DifficultyLevelsScreen from '../screens/Quizzes and Assessments/DifficultyLevelsScreen';
import EasyFeedbackScreen from '../screens/Quizzes and Assessments/EasyFeedbackScreen';
import OptionsScreen from '../screens/Quizzes and Assessments/OptionsScreen';
import McqsScreen from '../screens/Quizzes and Assessments/McqsScreen';
import SelectTopics from '../screens/Quizzes and Assessments/SelectTopics';
import StartQuiz from '../screens/Quizzes and Assessments/StartQuiz';
import QuizResultScreen from '../screens/Quizzes and Assessments/QuizResultScreen';
import EasyLevelScreen from '../screens/Quizzes and Assessments/EasyLevelScreen';
import NumberSelectionScreen from '../screens/Quizzes and Assessments/NumberSelectionScreen';
import DifficultLevelScreen from '../screens/Quizzes and Assessments/MediumLevelMcqsScreen';
import DifficultLevelFeedbackScreen from '../screens/Quizzes and Assessments/MediumLevelFeedbackScreen';
import MediumLevelMcqsScreen from '../screens/Quizzes and Assessments/MediumLevelMcqsScreen';
import MediumLevelFeedbackScreen from '../screens/Quizzes and Assessments/MediumLevelFeedbackScreen';
import { COLORS } from '../theme/colors';

const Stack = createStackNavigator();


  
const QuizStack = () => {
    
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
      name="EasyFeedbackScreen"
      component={EasyFeedbackScreen}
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
          name="MediumLevelMcqsScreen"
          component={MediumLevelMcqsScreen}
          options={{headerShown: false}}
        />
  </Stack.Navigator>
    
  );
};

export default QuizStack;
