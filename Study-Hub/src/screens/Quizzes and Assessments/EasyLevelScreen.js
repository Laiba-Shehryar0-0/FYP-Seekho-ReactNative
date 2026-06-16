import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import Button from '../../components/Button';
import { COLORS } from '../../theme/colors';
import { GROQ_API_KEY } from '../../config/apiKeys';

const EasyLevelScreen = ({route, navigation}) => {
  const [questions, setQuestions] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [timer, setTimer] = useState({minutes: 0, seconds: 0});
  const [intervalId, setIntervalId] = useState(null);
  const [loading, setLoading] = useState(true);
  const selectedTopic = route.params?.selectedTopic || 'Data Structures';

  useEffect(() => {
    generateQuestions();
    const interval = setInterval(() => {
      setTimer(prev => {
        const newSec = prev.seconds + 1;
        return {minutes: prev.minutes + (newSec === 60 ? 1 : 0), seconds: newSec % 60};
      });
    }, 1000);
    setIntervalId(interval);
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
              content: `Generate exactly 10 easy multiple choice questions about "${selectedTopic}" in computer science / data structures. Return ONLY a JSON array with no extra text. Format: [{"questionText": "...", "choices": ["A", "B", "C", "D"], "correctIndex": 0}]. The correctIndex is 0-based.`,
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
      Alert.alert('Error', 'Failed to generate quiz questions. Please try again.', [
        {text: 'Retry', onPress: generateQuestions},
        {text: 'Go Back', onPress: () => navigation.goBack()},
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = () => {
    clearInterval(intervalId);
    let score = 0;
    const newCorrectAnswers = {};
    questions.forEach((question, index) => {
      if (selectedOptions[index] === question.correctIndex) score++;
      newCorrectAnswers[index] = question.correctIndex;
    });
    navigation.navigate('EasyFeedbackScreen', {
      userScore: score,
      correctAnswers: newCorrectAnswers,
      questions,
      totalQuestions: questions.length,
      percentageScore: (score / questions.length) * 100,
      elapsedMinutes: timer.minutes,
      elapsedSeconds: timer.seconds,
    });
  };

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
          <Text style={styles.questionNumber}>Question #{questionIndex + 1}</Text>
          <Text style={styles.questionText}>{question.questionText}</Text>
          {question.choices.map((choice, choiceIndex) => (
            <TouchableOpacity
              key={choiceIndex}
              style={styles.choiceContainer}
              onPress={() =>
                setSelectedOptions({...selectedOptions, [questionIndex]: choiceIndex})
              }>
              <RadioButton
                value={choiceIndex}
                status={selectedOptions[questionIndex] === choiceIndex ? 'checked' : 'unchecked'}
                onPress={() =>
                  setSelectedOptions({...selectedOptions, [questionIndex]: choiceIndex})
                }
              />
              <Text style={styles.choiceText}>{choice}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Button text="Submit Quiz" bgColor={COLORS.primary} onPress={handleSubmitQuiz} />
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
    fontSize: 13,
  },
  topicText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    marginTop: 4,
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: COLORS.textSecondary,
  },
  questionContainer: {
    margin: 10,
    padding: 10,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    elevation: 3,
  },
  questionText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '700',
    marginBottom: 10,
  },
  choiceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  choiceText: {
    marginLeft: 8,
    color: COLORS.textSecondary,
  },
  buttonContainer: {
    margin: 20,
    marginBottom: 120,
    width: '100%',
    height: 55,
  },
});

export default EasyLevelScreen;
