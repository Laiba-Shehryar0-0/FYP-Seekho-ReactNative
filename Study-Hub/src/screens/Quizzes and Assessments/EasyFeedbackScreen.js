import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from '../../components/Button';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../../firebase';
import { useUser } from '../../../UserContext';
import { COLORS } from '../../theme/colors';

const EasyFeedbackScreen = ({ route }) => {
  const { userScore, questions, elapsedMinutes, elapsedSeconds } = route.params;
  const navigation = useNavigation();
  const { user } = useUser();
  const totalQuestions = questions.length;

  const navigateToRetakeQuiz = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'EasyLevelScreen' }],
    });
  };

  const navigateToQuizHome = () => {
    navigation.navigate('QuizHome');
  };

  useEffect(() => {
    if (user?.uid && user?.email) {
      addDoc(collection(db, 'EasyQuizScores'), {
        userId: user.uid,
        email: user.email,
        score: userScore,
        totalQuestions: totalQuestions,
        elapsedMinutes: elapsedMinutes,
        elapsedSeconds: elapsedSeconds,
        timestamp: new Date(),
      }).catch(e => console.error('Failed to store easy quiz score', e));
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.resultText}>Quiz Results</Text>
      <View style={styles.resultContainer}>
        <Text style={styles.scoreText}>{`Your Score: ${userScore} / ${totalQuestions}`}</Text>
        <Text style={styles.timeText}>{`Time Elapsed: ${elapsedMinutes} minutes ${elapsedSeconds} seconds`}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button text="Retake Quiz" bgColor={COLORS.primary} onPress={navigateToRetakeQuiz} />
        <Button text="Back to Home" bgColor={COLORS.primary} onPress={navigateToQuizHome} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  resultContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 20,
    width: '80%',
    marginBottom: 20,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '100%',
    alignItems: 'center',
  },
  resultText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.textPrimary,
  },
  scoreText: {
    fontSize: 22,
    marginBottom: 12,
    color: COLORS.textPrimary,
  },
  timeText: {
    fontSize: 18,
    marginBottom: 12,
    color: COLORS.textSecondary,
  },
});

export default EasyFeedbackScreen;
