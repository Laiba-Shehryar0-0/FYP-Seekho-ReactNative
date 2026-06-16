import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import { COLORS } from '../../theme/colors';
import SimpleHeader from '../../components/SimpleHeader';
import {Account, Other} from '../../assets/Icons';
import {NavigationContainer} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Settings = ({navigation}) => {
  return (
    <>
      <SimpleHeader headerText="Configurations" />
      <View
        style={{
          flexDirection: 'row',
          paddingTop: 15,
          marginTop: 15,
          paddingHorizontal: 15,
          paddingBottom: 5,
        }}>
        <Account />
        <Text style={styles.text1}>Account Management</Text>
      </View>
      <View
        style={{
          borderBottomColor: COLORS.borderMedium,
          borderBottomWidth: 1,

          marginBottom: 10,
          width: '90%',
          alignSelf: 'center',
        }}
      />
      <View style={{paddingHorizontal: 10, marginBottom: 10}}>
      <TouchableOpacity onPress={() => navigation.navigate('MyProfile')}>
  <Text style={styles.text2}>
    <Icon name="edit" size={18} color={COLORS.gray700} /> Edit Profile
  </Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => navigation.navigate('Feedback')}>
  <Text style={styles.text2}>
    <Icon name="Feedback And Ratings" size={18} color={COLORS.gray700} /> Feedback and Ratings
  </Text>
</TouchableOpacity>

        

        <TouchableOpacity
          onPress={() => navigation.navigate('PrivacySettings')}>
          <Text style={styles.text2}>
            <Icon name="privacy-tip" size={18} color={COLORS.gray700} /> Privacy
            Settings
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('HelpRequest')}>
          <Text style={styles.text2}>
            <Icon name="help-outline" size={18} color={COLORS.gray700} /> Help Request
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Settings;

const styles = StyleSheet.create({
  text1: {
    fontSize: 25,
    marginTop: 5,
    color: COLORS.textPrimary,
    marginHorizontal: 10,
    fontWeight: 'bold',
  },
  text2: {
    fontSize: 18,
    marginTop: 15,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  optionsContainer: {
    paddingHorizontal: 10,
    marginBottom: 10,
  },
});
