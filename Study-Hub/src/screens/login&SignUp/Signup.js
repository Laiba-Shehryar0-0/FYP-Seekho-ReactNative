import React, {useEffect, useLayoutEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import {db} from '../../../firebase'; // Import your Firestore instance
import {collection, addDoc, serverTimestamp} from 'firebase/firestore'; // Import collection and addDoc
import {createUserWithEmailAndPassword, GoogleAuthProvider, signInWithCredential} from 'firebase/auth';
import {auth} from '../../../firebase'; // Make sure to import your Firebase auth instance
import * as Animatable from 'react-native-animatable';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {GoogleSignin, GoogleSigninButton, statusCodes} from '@react-native-google-signin/google-signin';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS as THEME } from '../../theme/colors';
const COLORS = {primary: THEME.textPrimary, white: THEME.gray100, blue: THEME.gray500};
const Signup = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      await GoogleSignin.signOut();
      const response = await GoogleSignin.signIn();
      const idToken = response.idToken || response.data?.idToken;

      if (!idToken) {
        return;
      }
      const googleCredential = GoogleAuthProvider.credential(idToken);
      const userCredential = await signInWithCredential(auth, googleCredential);
      const user = userCredential?.user;

      if (!user) {
        Alert.alert('Error', 'Sign in succeeded but no user returned. Please try again.');
        return;
      }

      await addDoc(collection(db, 'users'), {
        Email: user?.email,
        Name: user?.displayName || '',
        ImageUri: user?.photoURL || '',
        lastLogin: serverTimestamp(),
        createdAt: serverTimestamp(),
      });

      navigation.navigate('Bottom');
    } catch (error) {
      if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Please wait', 'Sign in already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services not available.');
      } else {
        Alert.alert('Google Sign In Failed', error.message || 'Something went wrong.');
      }
    }
  };

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '899144781405-pekpmle7mkd6ta8d4gaev6rrvds04gp6.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  useEffect(() => {
    if (name) {
      const formattedName = name.replace(/\s+/g, '_').toLowerCase();
      const formattedUserName = `${formattedName}__`;
      setUserName(formattedUserName);
    }
  }, [name]);
  const addUser = async () => {
    try {
      await addDoc(collection(db, 'users'), {
        id: `user-${Math.random().toString(36).substr(2, 9)}`,  
        Name: name,
        Email: email,
        UserName: userName,
        Phone: userPhone,
        Role: userRole,
      });
      console.log('User Ccreated successfully!');
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  const handleSignUp = async () => {
    try {
      if (
        email.trim() === '' ||
        password.trim() === '' ||
        confirmPassword.trim() === ''
      ) {
        Alert.alert('Error', 'Please enter all fields');
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }

      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      addUser();
      Alert.alert('Success', 'Account created successfully');
      navigation.navigate('SignIn');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: THEME.background,
        borderWidth: 1,
        borderColor: THEME.borderMedium,
      },
      headerTitleStyle: {
        color: THEME.textPrimary,
        fontSize: 12,
        alignItems: 'center',
        alignSelf: 'center',
        fontWeight: '400',
      },
      headerTitle: 'Already have account?',
      headerRight: () => (
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('SignIn');
          }}
          style={{
            backgroundColor: THEME.primary,
            height: 35,
            width: 90,
            borderRadius: 20,
            marginRight: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: 'bold',
              alignSelf: 'center',
              color: COLORS.textWhite,
            }}>
            Sign In
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={THEME.surfaceDeep} barStyle="light-content" />

      <View style={styles.header}></View>

      <Animatable.View animation="fadeInUpBig" style={styles.footer}>
        <ScrollView>
          <Text
            style={{
              fontSize: 22,
              color: COLORS.primary,
              fontWeight: '600',
              alignSelf: 'center',
            }}>
            Get Started Free
          </Text>
          <Text
            style={{
              color: COLORS.blue,
              fontSize: 14,
              alignSelf: 'center',
              marginTop: 5,
              marginBottom: 20,
            }}>
            Introduce yourself to explore more.
          </Text>
          <Text style={styles.text_footer}>Name</Text>
          <View style={styles.action}>
            <FontAwesome name="user-o" color={THEME.iconDark} size={20} />

            <TextInput
              style={styles.textInput}
              placeholder="Enter Name"
              placeholderTextColor={THEME.textPlaceholder}
              value={name}
              onChangeText={text => setName(text)}
              autoCapitalize="none"
            />
          </View>
          <Text
            style={[
              styles.text_footer,
              {
                marginTop: 10,
              },
            ]}>
            Email
          </Text>
          <View style={styles.action}>
            <FontAwesome name="envelope-o" color={THEME.iconDark} size={20} />

            <TextInput
              style={styles.textInput}
              placeholder="Enter Email"
              placeholderTextColor={THEME.textPlaceholder}
              value={email}
              onChangeText={text => setEmail(text)}
              autoCapitalize="none"
            />
          </View>
          <Text
            style={[
              styles.text_footer,
              {
                marginTop: 10,
              },
            ]}>
            User Name
          </Text>
          <View style={styles.action}>
            <FontAwesome name="envelope-o" color={THEME.iconDark} size={20} />

            <TextInput
              style={styles.textInput}
              placeholder="Enter UserName"
              placeholderTextColor={THEME.textPlaceholder}
              value={userName}
              onChangeText={text => setUserName(text)}
              autoCapitalize="none"
            />
          </View>

          <Text
            style={[
              styles.text_footer,
              {
                marginTop: 10,
              },
            ]}>
              Phone Number
              </Text>
              <View style={styles.action}>
            <Feather name="phone" color={THEME.iconDark} size={20} />
            <TextInput
              placeholder="Enter Phone Number"
              placeholderTextColor={THEME.textPlaceholder}
              value={userPhone}
              style={styles.textInput}
              autoCapitalize="none"
              keyboardType='numeric'
              onChangeText={text => setUserPhone(text)}
            />
                      </View>

                      <Text
            style={[
              styles.text_footer,
              {
                marginTop: 10,
              },
            ]}>
              Role
              </Text>
              <View style={styles.action}>
            <Feather name="user" color={THEME.iconDark} size={20} />
            <TextInput
              placeholder="Enter your role student/teacher"
              placeholderTextColor={THEME.textPlaceholder}
              value={userRole}
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={text => setUserRole(text)}
            />
                      </View>

          <Text
            style={[
              styles.text_footer,
              {
                marginTop: 10,
              },
            ]}>
            Password
          </Text>
          <View style={styles.action}>
            <Feather name="lock" color={THEME.iconDark} size={20} />
            <TextInput
              placeholder="Enter Password"
              placeholderTextColor={THEME.textPlaceholder}
              secureTextEntry
              value={password}
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={text => setPassword(text)}
            />

          
          </View>

          <Text
            style={[
              styles.text_footer,
              {
                marginTop: 10,
              },
            ]}>
            Confirm Password
          </Text>
          <View style={styles.action}>
            <Feather name="lock" color={THEME.iconDark} size={20} />

            <TextInput
              style={styles.textInput}
              placeholder="Confirm Password"
              placeholderTextColor={THEME.textPlaceholder}
              value={confirmPassword}
              onChangeText={text => setConfirmPassword(text)}
              secureTextEntry
            />
          </View>

          <View style={styles.button}>
            <TouchableOpacity style={styles.signIn} onPress={handleSignUp}>
              <View style={styles.signIn}>
                <Text
                  style={[
                    styles.textSign,
                    {
                      color: THEME.textWhite,
                    },
                  ]}>
                  Sign Up
                </Text>
              </View>
            </TouchableOpacity>

            <Text style={{marginVertical: 10, color: THEME.textSubtle, fontSize: 12}}>
              Or Sign Up with
            </Text>
            <View style={styles.googleButtonContainer}>
              <GoogleSigninButton
                style={styles.googleButton}
                size={GoogleSigninButton.Size.Wide}
                color={GoogleSigninButton.Color.Dark}
                onPress={handleGoogleSignIn}
              />
            </View>

            <TouchableOpacity
              style={styles.adminButton}
              onPress={() => navigation.navigate('AdminLogin')}>
              <Text style={styles.adminButtonText}>Are you an Admin?</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </Animatable.View>
    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  googleButton: {
    width: '100%',
    height: '100%',
  },
  googleButtonContainer: {
    width: '65%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  header: {
    flex: 0.3,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 1,
    backgroundColor: THEME.background,
  },
  footer: {
    flex: Platform.OS === 'ios' ? 3 : 5,
    backgroundColor: THEME.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  text_header: {
    color: THEME.textPrimary,
    fontWeight: 'bold',
    fontSize: 18,
  },
  text_footer: {
    color: THEME.textPrimary,
    fontSize: 16,
  },
  action: {
    flexDirection: 'row',
    marginTop: 7,
    marginBottom:3,
    borderBottomWidth: 1,
    borderBottomColor: THEME.borderLight,
    // paddingBottom: 5,
  },
  textInput: {
    flex: 1,
    marginTop: Platform.OS === 'ios' ? 0 : -12,
    paddingLeft: 10,
    color: THEME.textPrimary,
  },
  button: {
    alignItems: 'center',
    marginTop: 20,
  },
  signIn: {
    width: '65%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: THEME.primary,
  },
  textSign: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  adminButton: {
    marginTop: 16,
    paddingVertical: 13,
    paddingHorizontal: 24,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: THEME.primary,
    width: '65%',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: COLORS.primaryTint,
  },
  adminButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.primary,
    letterSpacing: 0.3,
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
