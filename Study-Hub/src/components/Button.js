import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

const Button = ({ onPress, text, bgColor, textColor }) => {
  const buttonStyles = {
    ...styles.button,
    backgroundColor: bgColor || COLORS.orange, // Use provided bgColor or default value
  };

  const buttonTextStyles = {
    ...styles.buttonText,
    color: textColor || 'white', // Use provided textColor or default value
  };

  return (
    <TouchableOpacity style={buttonStyles} onPress={onPress}>
      <Text style={buttonTextStyles}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    height: 50,
    width: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    margin: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Button;
