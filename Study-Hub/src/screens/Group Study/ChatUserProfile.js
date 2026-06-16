import React, { useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, View, Text,TouchableOpacity, TextInput, StyleSheet, Image } from 'react-native';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { useUser } from '../../../UserContext'; // Import useUser from its file location
import SimpleHeader from '../../components/SimpleHeader';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../theme/colors';


const ChatUserProfile = () => {
  const { user } = useUser(); // Destructure to get the user from context
  const [userDetails, setUserDetails] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    if (user?.email) { // Check if email exists in user object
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
            setDescription(userData.Description || ''); // Assuming the field is called 'Description'
          } else {
            console.log('No user found with the provided email.');
          }
        } catch (error) {
          console.error('Error fetching user details:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchUserDetails();
    }
  }, [user?.email]); // React only to changes in user?.email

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
      <SimpleHeader headerText="My Profile" />
      <ScrollView contentContainerStyle={styles.scrollView}>
      <View style={styles.profileSection}>
  <Image
    style={styles.avatar}
    source={{ uri: userDetails?.ImageUri || '../../assets/images/avatar.png' }}
  />
  <View style={styles.iconRow}>
    <TouchableOpacity>
      <Feather name="phone-call" size={28} color={COLORS.gray800} style={styles.icon} />
    </TouchableOpacity>
    <TouchableOpacity>
      <Feather name="video" size={28} color={COLORS.gray800} style={styles.icon} />
    </TouchableOpacity>
    <TouchableOpacity>
      <Feather name="message-square" size={28} color={COLORS.gray800} style={styles.icon} />
    </TouchableOpacity>
    <TouchableOpacity>
      <Feather name="user-plus" size={28} color={COLORS.gray800} style={styles.icon} />
    </TouchableOpacity>
  </View>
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

    },
    profileSection: {
      alignItems: 'center',
      paddingVertical: 20,
      marginTop: 20,
    },
    detailsSection: {
      paddingHorizontal: 20,
      marginTop: 30,
      alighItems: 'center',
      justifyContent: 'center',

    },
    detailRow: {
      flexDirection: 'row',
      marginBottom: 10,
      alignItems: 'center',
      marginLeft: 50,
      marginTop: 10,

    },
    label: {
      fontSize: 16,
      color: COLORS.gray800,
      fontWeight: '600',
      width: 120,
    },
    value: {
      fontSize: 16,
      color: COLORS.gray800,
      flex: 1, // take up the rest of the row
    },
    avatar: {
      width: 150,
      height: 150,
      borderRadius: 75,
    },
    description: {
      borderWidth: 1,
      borderColor: 'gray',
      padding: 10,
      borderRadius: 5,
      minHeight: 100,
      textAlignVertical: 'top',
      marginBottom: 20,
    },
    saveButton: {
      backgroundColor: COLORS.linkBlue,
      borderRadius: 5,
      padding: 10,
      alignItems: 'center',
    },
    saveButtonText: {
      color: COLORS.textWhite,
      fontSize: 16,
    },

iconRow: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginTop: 50,
  width: '60%', // Adjust the width as needed
},
icon: {
  marginHorizontal: 10,
  
  
},

    // ... add any other styles you need
  });

  export default ChatUserProfile;