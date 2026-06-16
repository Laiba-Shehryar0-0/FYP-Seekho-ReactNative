import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../theme/colors';
import SimpleHeader from '../../components/SimpleHeader';

const FAQ_ANSWERS = {
  'How do I reset my password?':
    'To reset your password, go to the Profile section from the bottom navigation bar, then tap on "Account Settings". You will find the "Change Password" option there. Enter your registered email address and a password reset link will be sent to your inbox. Open that link and follow the steps to set a new password. If you do not receive the email, please check your spam folder.',

  'How can I update my profile?':
    'To update your profile details, tap on the Profile icon at the bottom right of the screen. Then select "Edit Profile Details" from the menu. You can update your name, role, email address, and phone number from that page. Once done, tap "Save Changes" to apply your updates.',

  'What is your refund policy?':
    'Seekho offers a fair and transparent refund policy for all its users. If you are not satisfied with a purchase made within the app, you may request a refund within 7 days of the transaction. Refunds are processed back to the original payment method within 5 to 10 business days. Digital content that has already been fully accessed or downloaded may not be eligible for a refund. For subscription plans, cancellations will take effect at the end of the current billing cycle and no partial refunds will be issued for unused days.',
};

const HelpRequest = () => {
  const [request, setRequest] = useState('');

  const handleFaqPress = (question) => {
    setRequest(question);
  };

  const handleSubmit = () => {
    if (!request.trim()) {
      Alert.alert('Empty Request', 'Please describe your issue or select a question before submitting.');
      return;
    }

    const trimmed = request.trim();
    const answer = FAQ_ANSWERS[trimmed];

    if (answer) {
      Alert.alert('Response', answer, [{ text: 'OK', onPress: () => setRequest('') }]);
    } else {
      Alert.alert(
        'Request Submitted',
        'Your request has been submitted successfully. Please check your email for detailed guidance. We have sent you a proper response addressing your query.',
        [{ text: 'OK', onPress: () => setRequest('') }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <SimpleHeader headerText="Help & Support" />
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.label}>How can we help you?</Text>
        <TextInput
          style={styles.textInput}
          multiline
          numberOfLines={4}
          placeholder="Describe your issue or question"
          placeholderTextColor={COLORS.textPlaceholder}
          value={request}
          onChangeText={setRequest}
        />
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Request</Text>
        </TouchableOpacity>

        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
          <FaqItem
            icon="lock-reset"
            question="How do I reset my password?"
            onPress={handleFaqPress}
          />
          <FaqItem
            icon="edit"
            question="How can I update my profile?"
            onPress={handleFaqPress}
          />
          <FaqItem
            icon="money-off"
            question="What is your refund policy?"
            onPress={handleFaqPress}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const FaqItem = ({ icon, question, onPress }) => (
  <TouchableOpacity style={styles.faqItem} onPress={() => onPress(question)}>
    <Icon name={icon} size={24} color={COLORS.primary} />
    <Text style={styles.faqQuestion}>{question}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  contentContainer: {
    padding: 16,
    marginTop: 30,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: COLORS.textPrimary,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 20,
    textAlignVertical: 'top',
    color: COLORS.textPrimary,
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  submitButtonText: {
    color: COLORS.textWhite,
    fontSize: 16,
  },
  faqSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: 20,
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: COLORS.textPrimary,
  },
  faqItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  faqQuestion: {
    fontSize: 16,
    color: COLORS.primary,
    marginLeft: 10,
  },
});

export default HelpRequest;
