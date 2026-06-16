import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {useUser} from '../../../UserContext';
import SimpleHeader from '../../components/SimpleHeader';
import {auth} from '../../../firebase';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {COLORS} from '../../theme/colors';

const UserProfileScreen = ({navigation}) => {
  const {user, setUser} = useUser();
  const [userDetails, setUserDetails] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      try {
        await GoogleSignin.signOut();
      } catch (_) {}
      setUser(null);
      navigation.reset({index: 0, routes: [{name: 'SignIn'}]});
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  useEffect(() => {
    if (!user?.email) {
      setLoading(false);
      return;
    }
    const fetchUserDetails = async () => {
      setLoading(true);
      try {
        const db = getFirestore();
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('Email', '==', user?.email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const userData = querySnapshot.docs[0].data();
          setUserDetails(userData);
          setDescription(userData.Description || '');
        } else {
          // Google user — create Firestore doc and use auth data
          const newUser = {
            Email: user?.email || '',
            Name: user?.displayName || '',
            ImageUri: user?.photoURL || '',
            Phone: '',
            Role: '',
            lastLogin: serverTimestamp(),
            createdAt: serverTimestamp(),
          };
          await addDoc(usersRef, newUser);
          setUserDetails(newUser);
        }
      } catch (error) {
        console.error('Error fetching user details:', error);
        setUserDetails({
          Email: user?.email || '',
          Name: user?.displayName || '',
          ImageUri: user?.photoURL || '',
          Phone: '',
          Role: '',
        });
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetails();
  }, [user?.email]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={{color: COLORS.textPrimary}}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!userDetails) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={{color: COLORS.textPrimary}}>No user details found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <SimpleHeader headerText="My Profile" />
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.profileSection}>
          <Image
            style={styles.avatar}
            source={
              userDetails?.ImageUri
                ? {uri: userDetails.ImageUri}
                : require('../../assets/images/avatar.png')
            }
          />
        </View>
        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{userDetails?.Name}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{userDetails?.Phone}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Email Address</Text>
            <Text style={styles.value}>{userDetails?.Email}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Role</Text>
            <Text style={styles.value}>{userDetails?.Role}</Text>
          </View>
        </View>
        <View style={{width: '90%', alignSelf: 'center', marginTop: 50}}>
          <TouchableOpacity style={styles.signIn} onPress={handleLogout}>
            <View style={styles.signIn}>
              <Text style={[styles.textSign, {color: COLORS.textPrimary}]}>
                Logout
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signIn: {
    width: '65%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
  },
  textSign: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollView: {
    flexGrow: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 4,
    marginTop: 30,
  },
  detailsSection: {
    paddingHorizontal: 20,
    marginTop: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
    marginLeft: 5,
    marginTop: 10,
  },
  label: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '700',
    width: 120,
  },
  value: {
    fontSize: 14,
    color: COLORS.textPrimary,
    flex: 1,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
});

export default UserProfileScreen;
