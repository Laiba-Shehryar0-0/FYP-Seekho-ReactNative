import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  TouchableWithoutFeedback,
  Image,
  StyleSheet,
  Animated,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import {useUser} from '../../UserContext'; // Adjust the path as necessary
import Settings from '../screens/Accounts/Settings';
import chat from '../assets/images/chat.png';
import group from '../assets/images/group.png';
import settings from '../assets/images/settings.png';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {NavigationContainer} from '@react-navigation/native';
import {COLORS} from '../theme/colors';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const Header = ({headerText}) => {
  const [drawerAnimation] = useState(new Animated.Value(-windowWidth));
  const navigation = useNavigation();
  const {user} = useUser();
  const [userImage, setUserImage] = useState(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const db = getFirestore();
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('Email', '==', user?.email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const userData = querySnapshot.docs[0].data();
          setUserImage(userData.ImageUri);
          setUserName(userData.Name); // Set user name
        } else {
          console.log('No user found with the provided email.');
        }
      } catch (error) {
        console.error('Error fetching user details:', error);
      }
    };

    if (user && user?.email) {
      fetchUserDetails();
    }
  }, [user?.email]);

  const openDrawer = () => {
    Animated.timing(drawerAnimation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(drawerAnimation, {
      toValue: -windowWidth,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  return (
    <>
      <TouchableWithoutFeedback onPress={closeDrawer}>
      <View style={styles.mainContent}>
        <View style={styles.header}>
          <View style={styles.row}>
            <TouchableOpacity style={styles.userIcon} onPress={openDrawer}>
              <Image
                source={
                  userImage
                    ? {uri: userImage}
                    : require('../assets/images/avatar.png')
                }
                style={styles.avatar}
              />
            </TouchableOpacity>
            <Text style={styles.title}>{headerText}</Text>
            <View></View>
          </View>
        </View>

      <Animated.View
        style={[
          styles.drawerContainer,
          {transform: [{translateX: drawerAnimation}]},
        ]}>
        {userImage && (
          <Image source={{uri: userImage}} style={styles.userAvatar} />
        )}
        <Text style={styles.userName}>{userName}</Text>
        <Text style={styles.txt}>View Profile</Text>
        <TouchableOpacity
          style={styles.drawerMenuItem}
          onPress={() => navigation.navigate('Main')}>
          <View style={styles.containImage}>
            <Image source={group} style={styles.menuImage} />
            <Text style={styles.drawerMenuText}>Focus Groups</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.drawerMenuItem}
          onPress={() => navigation.navigate('DiscussionHome')}>
          <View style={styles.containImage}>
            <Image source={chat} style={styles.menuImage} />
            <Text style={styles.drawerMenuText}>Online Community</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.lastdrawer}>
          <TouchableOpacity
            style={styles.drawerMenuItem}
            onPress={() => navigation.navigate('Settings')}>
            <View style={styles.containImage}>
              <Image source={settings} style={styles.menuImage} />
              <Text style={styles.drawerMenuText}>Settings</Text>
            </View>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.drawerMenuItem} onPress={closeDrawer}>
          <View style={styles.containImage}>
            <Text style={styles.drawerMenuText}>Close Drawer</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
      </View>
      </TouchableWithoutFeedback>
    </>
  );
};

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    // Add any additional styles for the main content area
  },
  header: {
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceDark,
    padding: 10,
    width: windowWidth,
    height: windowHeight * 0.19,
  },
  containImage: {
    flexDirection: 'row',
    marginTop: 10,
  },

  userAvatar: {
    width: 80,
    height: 80,
    borderRadius: 50,
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  menuImage: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  userName: {
    fontSize: 23,
    textAlign: 'center',
    color: COLORS.textPrimary,
    alignSelf: 'flex-start',
    marginLeft: 20,
    fontWeight: 'bold',
    marginTop: 40,
  },
  txt: {
    fontSize: 13,
    textAlign: 'center',
    color: COLORS.textSecondary,
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 3,
    fontWeight: 'bold',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginLeft: 10,
    marginTop: 10,
  },

  drawerMenuItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderMedium,
  },
  drawerMenuText: {
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    flexDirection: 'column',
  },
  userIcon: {
    marginRight: 10,
  },
  drawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: windowWidth * 0.9,
    height: '100%',
    backgroundColor: COLORS.surface,
    zIndex: 1000,
    elevation: 20,
    borderWidth: 1,
    borderColor: COLORS.borderMedium,
    paddingTop: 50,
  },
  title: {
    color: COLORS.gray100,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center', // Center the text
    justifyContent: 'center',
    marginTop: 20,
    marginLeft: -40,
  },
});

export default Header;
