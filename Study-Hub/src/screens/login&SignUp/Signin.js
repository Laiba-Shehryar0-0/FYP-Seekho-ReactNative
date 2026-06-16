import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import {Google, Fb, Fb2} from '../../assets/Icons';
import { auth, db } from '../../../firebase';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { GoogleSignin, GoogleSigninButton, statusCodes } from '@react-native-google-signin/google-signin';
import { useUser } from '../../../UserContext';
import { collection, updateDoc, addDoc, doc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { COLORS } from '../../theme/colors';


const Signin = ({ navigation }) => {
  const { setUser } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '899144781405-pekpmle7mkd6ta8d4gaev6rrvds04gp6.apps.googleusercontent.com',
    });
  }, []);

  const updateSecureTextEntry = () => {
    setData({
      ...data,
      secureTextEntry: !data.secureTextEntry,
    });
  };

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

      // Create or update the user's Firestore document
      const userQuery = query(collection(db, 'users'), where('Email', '==', user?.email));
      const querySnapshot = await getDocs(userQuery);

      if (querySnapshot.empty) {
        await addDoc(collection(db, 'users'), {
          Email: user?.email,
          Name: user?.displayName || '',
          ImageUri: user?.photoURL || '',
          lastLogin: serverTimestamp(),
          createdAt: serverTimestamp(),
        });
      } else {
        const userRef = doc(db, 'users', querySnapshot.docs[0].id);
        await updateDoc(userRef, { lastLogin: serverTimestamp() });
      }

      setUser(user);
      navigation.navigate('Bottom');
    } catch (error) {
      if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Please wait', 'Sign in is already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services not available or outdated.');
      } else {
        Alert.alert('Google Sign In Failed', error.message || 'Something went wrong.');
      }
    }
  };
  const handleResetPassword = async () => {
    if (email.trim() === '') {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    const auth = getAuth();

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
  const handleSignIn = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

       console.log(userCredential.user?.email)
      // Update user document with current timestamp for last login
      const userQuery = query(collection(db, 'users'), where('Email', '==', userCredential.user?.email));
      const querySnapshot = await getDocs(userQuery);

      if (!querySnapshot.empty) {
        // Update user document with current timestamp for last login
        const userDoc = querySnapshot.docs[0]; // Assuming there's only one document with the matching email
        const userRef = doc(db, 'users', userDoc.id);
        await updateDoc(userRef, {
          lastLogin: serverTimestamp()
        });
      }

      console.log('User signed in:', userCredential.user);
      setUser(userCredential.user);
      navigation.navigate('Bottom');
    } catch (error) {
      
      console.error('Error signing in:', error.message);

    
      Alert.alert('Sign In Failed', 'Invalid email or password. Please try again or sign up.');
    }
  };
  const [isSignIn, setIsSignIn] = useState(true); 
  const [data, setData] = React.useState({
    username: '',
    password: '',
    confirm_password: '',
    check_textInputChange: false,
    secureTextEntry: true,
    confirm_secureTextEntry: true,
  });
  return (
    <View style={{flex: 1, backgroundColor: COLORS.background}}>
          <View style={styles.switchContainer}>
          <TouchableOpacity
          onPress={() => 
            // setIsSignIn(false) 
            navigation.navigate('Signup')
          }
          style={[
            styles.switchButton,
            !isSignIn && styles.inactiveButton,
            {borderTopLeftRadius: 20, borderBottomLeftRadius: 20}, // Rounded corners for the left button
          ]}>
          <Text style={!isSignIn ? styles.activeText1 : styles.inactiveText1}>
            Sign Up
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setIsSignIn(true)}
          style={[
            styles.switchButton,
            isSignIn && styles.activeButton,
            {borderTopRightRadius: 20, borderBottomRightRadius: 20}, 
          ]}>
          <Text style={isSignIn ? styles.inactiveText : styles.activeText}>
            Sign In
          </Text>
        </TouchableOpacity>
      </View>



      <View style={{marginTop: 100, marginHorizontal: 30}}>
      <Text style={styles.text_footer}>
      Email
      <Text style={{color: 'red'}}> *</Text>
      </Text>
      <View style={styles.action}>
      <FontAwesome name="envelope" color={COLORS.iconDark} size={20} />
      <TextInput
            placeholder="Enter Your Email"
            placeholderTextColor={COLORS.textPlaceholder}
            style={styles.textInput}
            autoCapitalize="none"
            onChangeText={(text) => setEmail(text)}
            />
            
            </View>
            </View>
            <View style={{marginTop: 1, marginHorizontal: 30}}>
            <Text
            style={[
              styles.text_footer,
              {
                marginTop: 20,
              },
            ]}>
            Password
          </Text>
          <View style={styles.action}>
            <Feather name="lock" color={COLORS.iconDark} size={20} />
            <TextInput
              placeholder="Your Password"
              placeholderTextColor={COLORS.textPlaceholder}
              secureTextEntry={data.secureTextEntry ? true : false}
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={(text) => setPassword(text)}
              />
      <TouchableOpacity onPress={updateSecureTextEntry}>
              {data.secureTextEntry ? (
                <Feather name="eye-off" color="grey" size={20} />
              ) : (
                <Feather name="eye" color="grey" size={20} />
              )}
            </TouchableOpacity>
          </View>
      </View>
      <View style={styles.button}>
      <TouchableOpacity
              style={styles.signIn}
              onPress={handleSignIn}>
              <View
                style={styles.signIn}>
                <Text
                  style={[
                    styles.textSign,
                    {
                      color: COLORS.textWhite,
                    },
                  ]}>
                  Sign In
                </Text>
              </View>
            </TouchableOpacity>



            <Text style={{color: COLORS.textSubtle, fontSize: 14, fontWeight: 'bold', marginTop: 12, alignSelf: 'center', textDecorationLine: 'underline'}} onPress={() => navigation.navigate('ForgotPassword')}>
              Forgot Password?
            </Text>
            <Text style={{marginVertical: 10, color: COLORS.textSubtle, fontSize: 12}}>
              Or Sign In with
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
    </View>
  );
};

const styles = StyleSheet.create({
  text_footer: {
    color: COLORS.textPrimary,
    fontSize: 16,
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
    marginTop: 10,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  action: {
    flexDirection: 'row',
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    paddingBottom: 5,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    marginTop: Platform.OS === 'ios' ? 0 : -12,
    paddingLeft: 15,
    color: COLORS.textPrimary,
  },
  switchContainer: {
    marginTop: 40,
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: COLORS.borderMedium,
    borderRadius: 20,
    alignSelf: 'flex-start', // Center the switch in the parent view
    marginLeft: 30,
  },
  switchButton: {
    paddingVertical: 10, // Reduced padding for smaller buttons
    paddingHorizontal: 25, // Reduced padding for smaller buttons
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    backgroundColor: COLORS.primary,
    color: COLORS.textPrimary,
    fontSize: 17,
    borderRadius: 20,
  },
  inactiveButton: {
    backgroundColor: COLORS.background,
  },
  activeText: {
    color: COLORS.textPrimary,
    fontSize: 17,
  },
  inactiveText: {
    color: COLORS.textWhite,
    fontSize: 17,
  },
  activeText1: {
    color: COLORS.textPrimary,
    fontSize: 17,
  },
  inactiveText1: {
    color: COLORS.textLight,
    fontSize: 17,
    // color: COLORS.textWhite,
  },
  button: {
    alignItems: 'center',
    marginTop: 70,
    marginHorizontal:20,
  },
  signIn: {
    width: '65%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor:COLORS.primary,
  },
  textSign: {
    fontSize: 18,
    fontWeight: '600',
  },
  adminButton: {
    marginTop: 20,
    paddingVertical: 13,
    paddingHorizontal: 24,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    width: '65%',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: COLORS.primaryTint,
  },
  adminButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.3,
  },
});

export default Signin;
