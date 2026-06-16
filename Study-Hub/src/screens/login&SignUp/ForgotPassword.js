import React, {useLayoutEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
  StyleSheet,
  ScrollView,
  Alert,
  StatusBar,
  Image,
} from 'react-native';
import { auth } from '../../../firebase'; // Make sure to import your Firebase auth instance
import { sendPasswordResetEmail } from 'firebase/auth';
import {Back} from '../../assets/Icons';
import * as Animatable from 'react-native-animatable';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../theme/colors';


const ForgotPassword = ({navigation}) => {
  const [email, setEmail] = useState('');

  const [data, setData] = React.useState({
    username: '',
    password: '',
    confirm_password: '',
    check_textInputChange: false,
    secureTextEntry: true,
    confirm_secureTextEntry: true,
  });

  const textInputChange = val => {
    if (val.length !== 0) {
      setData({
        ...data,
        username: val,
        check_textInputChange: true,
      });
    } else {
      setData({
        ...data,
        username: val,
        check_textInputChange: false,
      });
    }
  };
  const handleResetPassword = async () => {
    if (email.trim() === '') {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }


    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        'Password Reset Email Sent',
        'Check your email for instructions to reset your password.'
      );
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to send password reset email. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={{flex: 1}}>
        <StatusBar backgroundColor={COLORS.primaryDeeper} barStyle="light-content" />

        <View style={styles.header}></View>

        <Animatable.View animation="fadeInUpBig" style={styles.footer}>
          <ScrollView>
            <Back
              width={30}
              height={30}
              onPress={() => {
                navigation.goBack();
              }}
            />
            <Text
              style={{
                fontSize: 24,
                color: COLORS.primary,
                fontWeight: '600',
                textAlign: 'center',
                marginTop: 20,
              }}>
              Forgot Password
            </Text>

            <Text
              style={{
                color: COLORS.textMuted,
                fontSize: 14,
                alignSelf: 'center',
                marginTop: 5,
                marginBottom: 55,
                marginHorizontal: 40,
                textAlign: 'center',
              }}>
              Please enter your email address below.
            </Text>

            <Image
              source={require('../../assets/images/lock.png')}
              style={{width: 150, height: 150, alignSelf: 'center', marginTop: -10, marginBottom: 10}}
            />

            <Text style={styles.text_footer}>Email</Text>
            <View style={styles.action}>
              <FontAwesome
                name="envelope"
                color={COLORS.primary}
                size={20}
                style={{Right: -100}}
              />
              <TextInput
                placeholder="Enter Your Email"
                placeholderTextColor={COLORS.textPlaceholder}
                style={styles.textInput}
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => setEmail(text)}
                />
 
      
              {email.length > 0 ? (
                <Animatable.View animation="bounceIn">
                  <Feather name="check-circle" color={COLORS.primary} size={26} />
                </Animatable.View>
              ) : null}
            </View>

            <View style={styles.button}>
              <TouchableOpacity
                style={styles.signIn}
                onPress={handleResetPassword}>
                <View
                  style={styles.signIn}>
                  <Text
                    style={[
                      styles.textSign,
                      {
                        color: COLORS.textWhite,
                      },
                    ]}>
                    Reset Password
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={styles.button}>
           
            </View>
          </ScrollView>
        </Animatable.View>
      </View>
    </View>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDeeper,
  },
  header: {
    flex: 0.6,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 1,
  },
  footer: {
    flex: Platform.OS === 'ios' ? 3 : 5,
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  text_header: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    fontSize: 30,
  },
  text_footer: {
    color: COLORS.iconDark,
    fontSize: 18,
    marginTop: 30,
    marginBottom: 10,
  },
  action: {
    flexDirection: 'row',
    marginTop: 5,
    borderWidth: 2,
    paddingTop: 15,
    padding: 13,
    paddingBottom: 5,
    borderRadius: 10,
    borderColor: COLORS.primary,
  },
  textInput: {
    flex: 1,
    marginTop: Platform.OS === 'ios' ? 0 : -12,
    paddingLeft: 10,
    color: COLORS.textDark,
  },
  button: {
    alignItems: 'center',
    marginTop: 40,
  },
  signIn: {
    width: '65%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    alignSelf: 'center',
    elevation: 2,
    backgroundColor: COLORS.primary,
  },
  textSign: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  textPrivate: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  color_textPrivate: {
    color: COLORS.textLight,
  },
});
