import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../theme/colors';
import SimpleHeader from '../../components/SimpleHeader';

const PrivacySettings = ({ navigation }) => {
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [isProfilePrivate, setIsProfilePrivate] = useState(false);
  const [receiveMarketingEmails, setReceiveMarketingEmails] = useState(true);

  const toggleLocation = () => setIsLocationEnabled(previousState => !previousState);
  const toggleProfilePrivacy = () => setIsProfilePrivate(previousState => !previousState);
  const toggleMarketingEmails = () => setReceiveMarketingEmails(previousState => !previousState);

  return (
    <SafeAreaView style={styles.container}>
      <SimpleHeader headerText="Privacy Settings" />
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <SettingRow 
          icon="location-on" 
          text="Enable Location Services" 
          description="Helps us provide location-based services" 
          value={isLocationEnabled} 
          onToggle={toggleLocation} 
        />
        <SettingRow 
          icon="visibility-off" 
          text="Make Profile Private" 
          description="You will not be visible in public searches" 
          value={isProfilePrivate} 
          onToggle={toggleProfilePrivacy} 
        />
        <SettingRow 
          icon="email" 
          text="Receive Marketing Emails" 
          description="Get updates and offers in your email" 
          value={receiveMarketingEmails} 
          onToggle={toggleMarketingEmails} 
        />
        {/* Add more settings rows as needed */}

        <View style={styles.privacySection}>
          <Text style={styles.privacyTitle}>Privacy Policy</Text>
          <Text style={styles.privacyText}>
            Read our Privacy Policy to understand how we collect, use, and protect your personal information.
          </Text>
          <TouchableOpacity
            style={styles.privacyButton}
            onPress={() => navigation.navigate('PrivacyPolicy')}>
            <Text style={styles.privacyButtonText}>View Privacy Policy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const SettingRow = ({ icon, text, description, onToggle, value }) => (
  <View style={styles.setting}>
    <Icon name={icon} size={24} color="gray" />
    <View style={styles.settingTextContainer}>
      <Text style={styles.settingText}>{text}</Text>
      <Text style={styles.settingDescription}>{description}</Text>
    </View>
    <Switch
      trackColor={{ false: COLORS.toggleGray, true: COLORS.toggleTeal }}
      thumbColor={value ? COLORS.toggleTealDark : COLORS.toggleTrackFalse}
      onValueChange={onToggle}
      value={value}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  contentContainer: {
    padding: 16,
  },
  setting: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  settingTextContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  settingText: {
    fontSize: 18,
    color: COLORS.textPrimary,
    marginBottom: 5,
  },
  settingDescription: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  privacySection: {
    marginTop: 30,
    padding: 10,
    backgroundColor: COLORS.gray200,
    borderRadius: 10,
  },
  privacyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: COLORS.textPrimary
  },
  privacyText: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 20,
  },
  privacyButton: {
    backgroundColor: COLORS.orange,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  privacyButtonText: {
    color: COLORS.textWhite,
    fontSize: 16,
  },
});

export default PrivacySettings;
