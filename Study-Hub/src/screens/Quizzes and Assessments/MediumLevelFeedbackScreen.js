import React, { useContext, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../../../UserContext';
import { getFirestore, doc, collection, addDoc } from 'firebase/firestore';
import { COLORS } from '../../theme/colors';

const MediumLevelFeedbackScreen = ({ route }) => {
  const navigation = useNavigation();
  const { user } = useUser();
  const db = getFirestore(); // Get Firestore instance

  const { userScore, totalQuestions, elapsedMinutes, elapsedSeconds } = route.params;

  useEffect(() => {
    if (user && user?.uid && user?.email) {
      storeQuizScore(user?.uid, user?.email, userScore, totalQuestions, elapsedMinutes, elapsedSeconds);
    } else {
      console.log('User UID or email is not available or incomplete');
    }
  }, [user, userScore, totalQuestions, elapsedMinutes, elapsedSeconds]);

  const storeQuizScore = async (uid, email, score, totalQuestions, minutes, seconds) => {
    try {
      await addDoc(collection(db, "MediumQuizScores"), {
        userId: uid,
        email: email,
        score: score,
        totalQuestions: totalQuestions,
        elapsedMinutes: minutes,
        elapsedSeconds: seconds,
        timestamp: new Date()  // Adding timestamp to track when the score was submitted
      });
      console.log('Quiz score stored successfully');
    } catch (error) {
      console.error('Failed to store quiz score', error);
    }
  };

  const navigateToRetakeQuiz = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MediumLevelMcqsScreen' }],
    });
  };

  const navigateToQuizHome = () => {
    navigation.navigate('QuizzHome');
  };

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
  resultText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.textPrimary,
  },
  resultContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 20,
    width: '80%',
    marginBottom: 20,
    elevation: 5,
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
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    width: '100%',
    alignItems: 'center',
  },
});

export default MediumLevelFeedbackScreen;
