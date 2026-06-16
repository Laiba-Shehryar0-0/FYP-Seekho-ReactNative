import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../theme/colors';

const windowWidth = Dimensions.get('window').width;

const StudyGroupHeader = ({ userName, userImage }) => {
  return (
    <View style={styles.header}>
      <Image
        source={userImage ? { uri: userImage } : require('../assets/images/avatar.png')}
        style={styles.avatar}
      />
      <Text style={styles.title}>{userName}</Text>
      <View style={styles.iconsContainer}>
        <TouchableOpacity>
          <Feather name="video" size={24} color={COLORS.textWhite} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Feather name="phone-call" size={24} color={COLORS.textWhite} style={styles.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.navyDeep,
    padding: 10,
    width: windowWidth,
    height: 60, // Adjust the height as needed
  },
  avatar: {
    width: 40, // Adjust size as needed
    height: 40, // Adjust size as needed
    borderRadius: 20, // Half the size of width/height to make it round
  },
  title: {
    color: COLORS.textWhite,
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 15, // Adjust spacing as needed
  },
});

export default StudyGroupHeader;
