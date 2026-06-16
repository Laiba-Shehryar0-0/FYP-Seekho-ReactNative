// Options.js
import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { useNavigation } from '@react-navigation/native';
import SimpleHeader from '../../components/SimpleHeader';
import { COLORS } from '../../theme/colors';

const OptionsScreen = () => {
  const navigation = useNavigation();

  const navigateToOptionsScreen = () => {
    navigation.navigate('OptionsScreen');
  };

  

  const navigateToRandomQuiz = () => {
    const topics = [
      'array', 'string', 'linked-list', 'stack', 'queue', 'tree',
      'heap', 'hashing', 'graph', 'matrix', 'backtracking', 'dynamic-programming',
    ];
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    navigation.navigate('DifficultyLevelsScreen', { selectedTopic: randomTopic });
  };

  return (
    <>
      <SimpleHeader headerText="Quiz Generation Options" />
      <View style={styles.container}>
        <Text style={styles.text}>Choose an Option</Text>
        <TouchableOpacity style={styles.button} onPress={navigateToRandomQuiz}>
          <Text style={styles.buttonText}>Generate Random Quiz Questions</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 60,
    backgroundColor: COLORS.background,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: COLORS.textPrimary,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    borderRadius: 10,
  },
  buttonText: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OptionsScreen;
