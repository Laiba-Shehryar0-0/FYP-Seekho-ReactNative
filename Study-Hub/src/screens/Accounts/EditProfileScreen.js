import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { getFirestore, collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { useUser } from '../../../UserContext'; // Make sure the path to useUser is correct
import SimpleHeader from '../../components/SimpleHeader'; // Make sure the path to SimpleHeader is correct
import { COLORS } from '../../theme/colors';

const EditProfileScreen = () => {
  const { user } = useUser();
  console.log('UserE:', user);
  const [userDetails, setUserDetails] = useState(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      const fetchUserDetails = async () => {
        setLoading(true);
        const db = getFirestore();
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('Email', '==', user?.email));
        try {
          const querySnapshot = await getDocs(q);
          if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            setUserDetails(userData);
            setName(userData.Name || '');
            setRole(userData.Role || '');
            setEmail(userData.Email || '');
            setPhone(userData.Phone || '');
          } else {
            console.log('No user found with the provided email.');
          }
        } catch (error) {
          console.error('Error fetching user details:', error);
          Alert.alert('Error', 'Error fetching user details.');
        } finally {
          setLoading(false);
        }
      };

      fetchUserDetails();
    }
  }, [user?.email]);
const handleSaveChanges = async () => {
  // Make sure userDetails and userDetails.Id are defined
  if (!userDetails || !userDetails.Id) {
    Alert.alert('Error', 'No user details to save or no user Id is defined.');
    return;
  }

  try {
    const db = getFirestore();
    // Here, make sure that userDetails.Id is a string and it's the correct document ID
    const userRef = doc(db, 'users', userDetails.Id.toString()); // Convert Id to string to prevent any potential type issues
    await updateDoc(userRef, {
      Name: name,
      Role: role,
      Email: email,
      Phone: phone,
    });
    Alert.alert('Success', 'Profile updated successfully.');
  } catch (error) {
    console.error('Error updating user details:', error);
    Alert.alert('Error', `Failed to update profile. ${error.message || 'Please try again.'}`);
  }
};

console.log('UserDetails:', userDetails);


  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}><Text>Loading...</Text></View>
      </SafeAreaView>
    );
  }

  if (!userDetails) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}><Text>No user details found.</Text></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <SimpleHeader headerText="Edit Profile Details" />
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.form}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
          />
          <Text style={styles.label}>Role</Text>
          <TextInput
            style={styles.input}
            value={role}
            onChangeText={setRole}
            placeholder="Enter your role"
          />
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: COLORS.surface,
      justifyContent: 'center',
    },
    scrollView: {
      flexGrow: 1,
      marginTop: 40,
    },
    form: {
      padding: 20,
    },
    label: {
      fontSize: 16,
      color: COLORS.gray800,
      marginBottom: 5,
    },
    input: {
      borderWidth: 1,
      borderColor: COLORS.borderLight,
      borderRadius: 8,
      padding: 15,
      marginBottom: 15,
      fontSize: 16,
      color: COLORS.textPrimary
    },
    saveButton: {
      backgroundColor: COLORS.primary,
      borderRadius: 8,
      padding: 15,
      alignItems: 'center',
      marginTop: 10,
    },
    saveButtonText: {
      color: COLORS.textWhite,
      fontSize: 18,
    },
    profilePicContainer: {
      alignItems: 'center',
      marginVertical: 20,
    },
    profilePic: {
      width: 100,
      height: 100,
      borderRadius: 50,
    },
    changePicButton: {
      position: 'absolute',
      bottom: 0,
      right: 0,
    },
    header: {
      backgroundColor: 'navy',
      padding: 20,
      alignItems: 'center',
    },
    headerText: {
      color: COLORS.textWhite,
      fontSize: 22,
    },
  });

export default EditProfileScreen;
