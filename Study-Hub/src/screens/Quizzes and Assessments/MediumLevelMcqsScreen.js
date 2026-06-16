import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {RadioButton} from 'react-native-paper';
import Button from '../../components/Button';
import { COLORS } from '../../theme/colors';
import { GROQ_API_KEY } from '../../config/apiKeys';

const MediumLevelMcqsScreen = ({route}) => {
  const navigation = useNavigation();
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timer, setTimer] = useState({minutes: 0, seconds: 0});
  const [loading, setLoading] = useState(true);
  const selectedTopic = route?.params?.selectedTopic || 'Data Structures';

  useEffect(() => {
    generateQuestions();
    const interval = setInterval(() => {
      setTimer(prev => {
        const newSec = prev.seconds + 1;
        return {minutes: prev.minutes + (newSec === 60 ? 1 : 0), seconds: newSec % 60};
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const generateQuestions = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'user',
              content: `Generate exactly 10 medium-difficulty multiple choice questions about "${selectedTopic}" in computer science / data structures. Return ONLY a JSON array with no extra text. Format: [{"questionText": "...", "choices": ["A", "B", "C", "D"], "correctIndex": 0}]. The correctIndex is 0-based.`,
            },
          ],
          max_tokens: 2000,
          temperature: 0.7,
        }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      const raw = data.choices[0].message.content.trim();
      const jsonStart = raw.indexOf('[');
      const jsonEnd = raw.lastIndexOf(']') + 1;
      const parsed = JSON.parse(raw.slice(jsonStart, jsonEnd));
      setQuestions(parsed);
    } catch (error) {
      console.error('Error generating questions:', error);
      Alert.alert('Error', 'Failed to load quiz questions. Please try again.', [
        {text: 'Retry', onPress: generateQuestions},
        {text: 'Go Back', onPress: () => navigation.goBack()},
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = useCallback((questionIndex, choiceIndex) => {
    setSelectedAnswers(prev => ({...prev, [questionIndex]: choiceIndex}));
  }, []);

  const submitAnswers = useCallback(() => {
    let score = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctIndex) score++;
    });
    navigation.navigate('MediumLevelFeedbackScreen', {
      userScore: score,
      totalQuestions: questions.length,
      elapsedMinutes: timer.minutes,
      elapsedSeconds: timer.seconds,
    });
  }, [selectedAnswers, questions, timer, navigation]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.cyan} />
        <Text style={styles.loadingText}>Generating quiz questions...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          Time Elapsed: {timer.minutes}m {timer.seconds}s
        </Text>
        <Text style={styles.topicText}>Topic: {selectedTopic}</Text>
      </View>

      {questions.map((question, questionIndex) => (
        <View key={questionIndex} style={styles.questionContainer}>
          <Text style={styles.questionText}>{question.questionText}</Text>
          {question.choices.map((choice, choiceIndex) => (
            <TouchableOpacity
              key={choiceIndex}
              style={styles.choiceContainer}
              onPress={() => handleAnswerChange(questionIndex, choiceIndex)}>
              <RadioButton
                value={choiceIndex}
                status={selectedAnswers[questionIndex] === choiceIndex ? 'checked' : 'unchecked'}
                onPress={() => handleAnswerChange(questionIndex, choiceIndex)}
                color={COLORS.cyan}
              />
              <Text style={styles.choiceText}>{choice}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Button onPress={submitAnswers} text="Submit Quiz" bgColor={COLORS.primary} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.background,
    padding: 10,
    alignItems: 'center',
  },
  headerText: {
    color: COLORS.textPrimary,
    fontSize: 16,
  },
  topicText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    marginTop: 4,
  },
  questionContainer: {
    margin: 10,
    padding: 10,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    elevation: 3,
  },
  questionText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  choiceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    padding: 5,
    borderRadius: 5,
  },
  choiceText: {
    marginLeft: 10,
    color: COLORS.textSecondary,
  },
  buttonContainer: {
    margin: 20,
    marginBottom: 120,
    width: '90%',
    height: 55,
    alignSelf: 'center',
  },
});

export default MediumLevelMcqsScreen;
