import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SimpleHeader from '../../components/SimpleHeader';
import Button from '../../components/Button';
import { COLORS } from '../../theme/colors';

const difficultyLevels = ['Easy', 'Medium', 'Hard'];

const DifficultyLevelsScreen = ({ route }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const navigation = useNavigation();

  const handleDifficultySelection = (difficulty) => {
    setSelectedDifficulty(difficulty);
  };

  const navigateToQuizHome = () => {
    if (!selectedDifficulty) {
      Alert.alert('Select Difficulty', 'Please select a difficulty level first.');
      return;
    }
    const selectedTopic = route.params?.selectedTopic || route.params?.selectedSubject || 'Data Structures';
    if (selectedDifficulty === 'Easy') {
      navigation.navigate('EasyLevelScreen', {selectedTopic, selectedDifficulty});
    } else if (selectedDifficulty === 'Medium') {
      navigation.navigate('DifficultLevelScreen', {selectedTopic, selectedDifficulty});
    } else if (selectedDifficulty === 'Hard') {
      navigation.navigate('DifficultLevelScreen', {selectedTopic, selectedDifficulty});
    }
  };

  return (
    <>
      <View style={styles.container}>
        <SimpleHeader headerText="Choose Difficulty" showBackButton={true} />
        <View style={styles.difficultyContainer}>
          {difficultyLevels.map((difficulty) => (
            <TouchableOpacity
              key={difficulty}
              style={[
                styles.difficultyItem,
                selectedDifficulty === difficulty && styles.selectedDifficulty,
              ]}
              onPress={() => handleDifficultySelection(difficulty)}
            >
              <Text style={styles.difficultyText}>{difficulty}</Text>
              {selectedDifficulty === difficulty && <Text style={styles.tick}>✔</Text>}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.btn}>
        <TouchableOpacity
         onPress={navigateToQuizHome}
              style={styles.signIn}
              >
              <View
                style={styles.signIn}>
                <Text
                  style={[
                    styles.textSign,
                    {
                      color: COLORS.textPrimary,
                    },
                  ]}>
                 Done
                </Text>
              </View>
            </TouchableOpacity>

          
        </View>
      </View>
    </>
  );
};


const styles = StyleSheet.create({
  signIn: {
    width: '85%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    flexDirection: 'row',
    backgroundColor:COLORS.primary
  },
  textSign: {
    fontSize: 18,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  difficultyContainer: {
    padding: 20,
  },
  difficultyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderMedium,
  },
  selectedDifficulty: {
    backgroundColor: COLORS.background,
  },
  difficultyText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  tick: {
    color: COLORS.emerald,
    fontSize: 18,
  },
  btn: {
    marginTop: 20,
    width:'100%',
    height:'45%',
    justifyContent:'flex-start',
    alignItems:'center',
  },
  button: {
    backgroundColor: COLORS.success, // Green color as an example
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default DifficultyLevelsScreen;
