import React from 'react';
import { View, StyleSheet, Text, TextInput } from 'react-native';
import { COLORS } from '../../theme/colors';

const CreateForumScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Create Thread</Text>
      <View style={styles.blueBox}>
        <View style={styles.orangeBox}>
          <Text style={styles.orangeBoxText}>Create your own thread</Text>
        </View>
      </View>
      <TextInput
        style={styles.textArea}
        placeholder="Write what is in your mind..."
        multiline
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  blueBox: {
    backgroundColor: 'blue',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  orangeBox: {
    backgroundColor: 'orange',
    padding: 10,
    borderRadius: 5,
  },
  orangeBoxText: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
  },
  textArea: {
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderRadius: 5,
    padding: 10,
    height: 150,
  },
});

export default CreateForumScreen;
