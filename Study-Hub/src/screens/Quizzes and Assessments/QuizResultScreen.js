import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../../firebase';
import { useUser } from '../../../UserContext';
import { COLORS } from '../../theme/colors';

const QuizResultScreen = ({ route }) => {
  const navigation = useNavigation();
  const { user } = useUser();
  const {
    userScore,
    score,
    correctAnswers,
    totalQuestions,
    elapsedMinutes,
    elapsedSeconds,
  } = route.params;

  const finalScore = userScore !== undefined ? userScore : score;
  const passed = finalScore >= 5;

  useEffect(() => {
    if (user?.uid && user?.email) {
      addDoc(collection(db, 'HardQuizScores'), {
        userId: user.uid,
        email: user.email,
        score: finalScore,
        totalQuestions: totalQuestions,
        elapsedMinutes: elapsedMinutes,
        elapsedSeconds: elapsedSeconds,
        timestamp: new Date(),
      }).catch(e => console.error('Failed to store hard quiz score', e));
    }
  }, []);

  const navigateToRetakeQuiz = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'McqsScreen' }],
    });
  };

  const navigateToQuizHome = () => {
    navigation.navigate('QuizzHome');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Quiz Results</Text>

      <View style={styles.card}>
        <Text style={[styles.verdict, passed ? styles.passed : styles.failed]}>
          {passed
            ? `Congratulations! You passed the quiz.`
            : `You failed the quiz.`}
        </Text>

        <Text style={[styles.scoreText, passed ? styles.passed : styles.failed]}>
          {`Score: ${finalScore} / ${totalQuestions}`}
        </Text>

        <Text style={styles.detail}>
          {`Time: ${elapsedMinutes}m ${elapsedSeconds}s`}
        </Text>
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
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: COLORS.textPrimary,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 24,
    width: '85%',
    marginBottom: 30,
    elevation: 3,
    alignItems: 'center',
  },
  verdict: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 14,
  },
  scoreText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  detail: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  passed: {
    color: COLORS.successDark,
  },
  failed: {
    color: COLORS.errorDark,
  },
  buttonContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
  },
});

export default QuizResultScreen;
