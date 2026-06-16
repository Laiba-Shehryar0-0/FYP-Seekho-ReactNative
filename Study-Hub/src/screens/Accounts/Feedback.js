import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { db } from '../../../firebase';
import { COLORS } from '../../theme/colors';
import SimpleHeader from '../../components/SimpleHeader';
import { getFirestore, collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { useUser } from '../../../UserContext';
const FeedbackScreen = () => {
  const [rating, setRating] = useState(0);
  const [satisfaction, setSatisfaction] = useState('');
  const [Feedback, setFeedback] = useState('');
  const { user } = useUser();
  const handleRating = value => {
    setRating(value);
  };
  useEffect(() => {
    console.log(user?.email)
 
  }, []);
  
  const submitFeedback = async () => {
    if (!satisfaction && !Feedback && rating === 0) {
      Alert.alert('Empty Feedback', 'Please fill in at least one field before submitting.');
      return;
    }
    try {
      await addDoc(collection(db, 'feedback'), {
        Rating: rating,
        Satisfaction: satisfaction,
        Feedback: Feedback,
        user: user?.email,
      });
      Alert.alert(
        'Thank You!',
        'Thanks for submitting your response. Your feedback helps us improve!',
        [{ text: 'OK' }]
      );
      setRating(0);
      setSatisfaction('');
      setFeedback('');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      Alert.alert('Error', 'Failed to submit feedback. Please try again.');
    }
  };

  const handleSatisfaction = value => {
    setSatisfaction(value);
  };

  
  return (
    <><View style={{flex:1, backgroundColor:COLORS.surface}}>
  <SimpleHeader headerText="Feedback " />
      <ScrollView contentContainerStyle={{ ...styles.scrollViewContent, backgroundColor: COLORS.surface }}>

        <View style={styles.container}>
          <Text style={styles.question}>
            Overall, How do you feel about our App?
          </Text>
          <View style={styles.radioContainer}>
            {[
              'Very Satisfied',
              'Satisfied',
              'Neutral',
              'Dissatisfied',
              'Very Dissatisfied',
            ].map(option => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.radioButton,
                  satisfaction === option && styles.selectedRadio,
                ]}
                onPress={() => handleSatisfaction(option)}>
                <View style={styles.radioCircle}>
                  {satisfaction === option && (
                    <Text style={styles.check}>✓</Text>
                  )}
                </View>
                <Text style={styles.radioText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.question}>
            Overall, How do you feel about our App?
          </Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter Feedback"
            placeholderTextColor={COLORS.textPlaceholder}
            value={Feedback}
            onChangeText={text => setFeedback(text)}
            autoCapitalize="none"
          />
          <View style={{ display:'flex',  alignItems:'center', paddingTop:30, }}>
            <Text style={styles.question}>Rate your experience:</Text>
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map(value => (
                <TouchableOpacity
                  key={value}
                  style={[styles.ratingItem]}
                  onPress={() => handleRating(value)}>
                  <Text style={styles.star}>{rating >= value ? '★' : '☆'}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TouchableOpacity style={styles.signIn} onPress={submitFeedback}>
              <View style={styles.signIn}>
                <Text
                  style={[
                    styles.textSign,
                    {
                      color: COLORS.textWhite,
                    },
                  ]}>
                  Submit
                </Text>
              </View>
            </TouchableOpacity>

         
        </View>
      </ScrollView>
    </View>
    
    </>
  );
};

const styles = StyleSheet.create({
    signIn: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        flexDirection: 'row',
        backgroundColor: COLORS.primary,
      },
      textSign: {
        fontSize: 18,
        fontWeight: 'bold',
      },
  textInput: {
    // marginTop: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderRadius: 5,
    color: COLORS.iconDark,
    fontSize: 15,
    minHeight: 100, // Set minimum height for multiline input
    textAlignVertical: 'top', // Align text to top when multiline
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: 10,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    marginBottom: 5,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  ratingItem: {
    marginHorizontal: 5,
  },
  star: {
    fontSize: 30,
    color: COLORS.warning,
  },
  radioContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 20,
    fontSize: 16,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    fontSize: 16,
  },
  selectedRadio: {
    fontSize: 16,

    paddingHorizontal: 8, // Adjust padding to keep the text centered
  },
  radioCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.textPrimary,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  check: {
    fontSize: 20,
    color: COLORS.textWhite,
  },
  radioText: {
    fontSize: 14,
    color: COLORS.gray800,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 5,
  },
  submitButtonText: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
  },
});

export default FeedbackScreen;
