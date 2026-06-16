import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  TouchableHighlight,
  Alert,
  TouchableOpacity,
} from 'react-native';
import {PermissionsAndroid} from 'react-native';
import React, {useState, useEffect, useContext} from 'react';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import {Camera} from '../../assets/Icons';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import firebase from '@react-native-firebase/app';
import firestore from '@react-native-firebase/firestore';
import {auth} from '../../../firebase';
import {useUser} from '../../../UserContext';
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs, doc,
  setDoc,
} from 'firebase/firestore';
import {db} from '../../../firebase';
import { COLORS } from '../../theme/colors';
const MyProfile = ({}) => {
  const {user, setUserData} = useUser();
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState(null);

  const fetchUserData = async (email) => {
    try {
      const db = getFirestore(); // Get Firestore instance
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('Email', '==', email));
      const querySnapshot = await getDocs(q);
  
      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        setUserName(userData.Name);
        setUserImage(userData.ImageUri);
      } else {
        // Fallback to Firebase Auth data for Google users
        setUserName(user?.displayName || '');
        setUserImage(user?.photoURL || null);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
  
  // Fetch user data on component mount
  useEffect(() => {
    fetchUserData(user?.email);
  }, [user?.email]);
  
  const navigation = useNavigation();
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: COLORS.background,
      },
      headerTitleStyle: {
        color: COLORS.textPrimary,
      },
      headerTintColor: COLORS.gray100,
      headerTitle: 'My Profile',
      color: COLORS.textPrimary,
      headerRight: () => (
        <View style={{marginRight: 15}}>
          <MaterialCommunityIcons
            name="bell-outline"
            size={25}
            color={COLORS.gray100}
            onPress={() => {
              /* Handle icon press */
            }}
          />
        </View>
      ),
    });
  }, [navigation]);

  const handleEditPhoto = () => {
    Alert.alert('Edit Profile Picture', 'Choose an option', [
      {
        text: 'Take Photo',
        onPress: handleTakePhoto,
      },
      {
        text: 'Choose from Gallery',
        onPress: handleSelectFromGallery,
      },
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const handleTakePhoto = async () => {
    const options = {mediaType: 'photo', includeBase64: true, saveToPhotos: true};
    try {
      const response = await launchCamera(options);
      if (!response.didCancel && !response.error && response.assets?.[0]?.uri) {
        setUserImage(response.assets[0].uri);
        saveImageToFirestore(response.assets[0].uri);
      }
    } catch (error) {
      console.error('Camera error:', error);
    }
  };

  const handleSelectFromGallery = async () => {
    const options = {mediaType: 'photo', includeBase64: true};
    try {
      const response = await launchImageLibrary(options);
      if (!response.didCancel && !response.error && response.assets?.[0]?.uri) {
        setUserImage(response.assets[0].uri);
        saveImageToFirestore(response.assets[0].uri);
      }
    } catch (error) {
      console.error('Gallery error:', error);
    }
  };
  const saveImageToFirestore = async (imageUri) => {
    try {
      const db = getFirestore(); // Get Firestore instance
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('Email', '==', user?.email));
      const querySnapshot = await getDocs(q);
  
      if (!querySnapshot.empty) {
        // If a user with the provided email is found, update their document with the image URI
        const userDoc = querySnapshot.docs[0];
        const userRef = doc(db, 'users', userDoc.id);
        await setDoc(userRef, {ImageUri: imageUri}, {merge: true}); // Merge with existing data
        console.log('Image URI saved to Firestore');
      } else {
        console.log('No user found with the provided email.');
      }
    } catch (error) {
      console.error('Error saving image URI to Firestore:', error);
    }
  };
  return (
    <View style={{flex: 1, backgroundColor: COLORS.background, paddingTop: 40}}>
      <View style={styles.container2}></View>

      <View style={styles.avatarWrapper}>
        {userImage ? (
          <Image source={{uri: userImage}} style={styles.logo1} />
        ) : (
          <Image
            source={require('../../assets/images/Profile.png')}
            style={styles.logo1}
          />
        )}
        <TouchableOpacity style={styles.editBadge} onPress={handleEditPhoto}>
          <MaterialCommunityIcons name="camera" size={18} color={COLORS.textWhite} />
        </TouchableOpacity>
      </View>
      <View style={styles.textpart}>
        <>
          <Text style={styles.text1}>{userName}</Text>
          <Text numberOfLines={1}>{user?.email}</Text>
        </>
      </View>

      <View style={styles.button1}>
        <TouchableHighlight
          style={styles.OneButton}
          onPress={() => navigation.navigate('EditProfileScreen')}
          underlayColor={COLORS.textDeepest}>
          <>
            <View style={styles.child}>
              <View style={styles.circle}>
                <Octicons
                  name="pencil"
                  size={23}
                  color={COLORS.gray100}
                  style={styles.logo}
                />
              </View>
              <Text style={styles.optionTitle}>Edit Profile</Text>
            </View>
            <Ionicons
              name="chevron-forward-outline"
              size={30}
              color={COLORS.cyan}
            />
          </>
        </TouchableHighlight>
        <TouchableHighlight
          style={styles.OneButton}
          onPress={() => navigation.navigate('ChangePassword')}
          underlayColor={COLORS.textDeepest}>
          <>
            <View style={styles.child}>
              <View style={styles.circle}>
                <MaterialCommunityIcons name="lock" size={26} color={COLORS.gray100} />
              </View>
              <Text style={styles.optionTitle}>Change Password</Text>
            </View>
            <Ionicons
              name="chevron-forward-outline"
              size={30}
              color={COLORS.cyan}
            />
          </>
        </TouchableHighlight>
      </View>
    </View>
  );
};

export default MyProfile;

const styles = StyleSheet.create({
  container2: {
    width: '130%',
    alignSelf: 'center',
    height: '18%',
    borderBottomLeftRadius: 190,
    borderBottomRightRadius: 190,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },
  avatarWrapper: {
    alignSelf: 'center',
    marginTop: 20,
  },
  logo1: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  editBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: COLORS.accentDark,
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  textpart: {
    alignItems: 'center',
    marginTop: 5,
  },
  text1: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  button1: {
    marginTop: 60,
    alignItems: 'center',
  },
  circle: {
    backgroundColor: COLORS.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  OneButton: {
    width: '90%',
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    borderRadius: 20,
    elevation: 7,
    paddingHorizontal: 10,
  },
  child: {
    width: '60%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  optionTitle: {
    fontSize: 18,
    color: COLORS.textPrimary,
    marginLeft: 10,
  },
});
