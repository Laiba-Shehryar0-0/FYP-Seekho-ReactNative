import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { COLORS } from '../../theme/colors';

const GroupChat = () => {
  const [question, setQuestion] = useState('');

  const sendMessage = () => {
    console.log('Send Message:', question);
    // Add logic to send message or question.
    setQuestion(''); // Clear input after sending message
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* You can use your own icons and place them as needed */}
        <Text style={styles.headerTitle}>Maths Group</Text>
        {/* Other header icons */}
      </View>

      <ScrollView style={styles.messagesContainer}>
        {/* These message bubbles should come from your state or props */}
        <View style={styles.messageBubble}>
          <Image source={require('../../assets/images/avatar.png')} style={styles.avatar} />
          <Text style={styles.messageText}>Why Mathematics is so hard??</Text>
        </View>
        <View style={styles.messageBubble}>
          <Image source={require('../../assets/images/avatar.png')} style={styles.avatar} />
          <Text style={styles.messageText}>Hey anyone who knows about geometry?</Text>
        </View>
        <View style={styles.messageBubble}>
          <Image source={require('../../assets/images/avatar.png')} style={styles.avatar} />
          <Text style={styles.messageText}>Yes</Text>
        </View>
        {/* Add more message bubbles as needed */}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Ask your question here..."
          value={question}
          onChangeText={setQuestion}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          {/* You can use your own send icon here */}
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: COLORS.surface, // You can adjust the color
  },
  headerTitle: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  messagesContainer: {
    flex: 1,
    // Additional padding or margins can be applied
  },
  messageBubble: {
    flexDirection: 'row',
    padding: 10,
    margin: 10,
    backgroundColor: COLORS.peach, // Adjust the bubble color
    borderRadius: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
  },
  messageText: {
    // Add text styles for message
  },
  inputArea: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight, // Border color for input area
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.borderLight, // Input border color
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  sendButton: {
    marginLeft: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: COLORS.orangePure, // Send button background color
    borderRadius: 20,
  },
  sendButtonText: {
    color: COLORS.textWhite, // Send button text color
  },
});

export default GroupChat;
