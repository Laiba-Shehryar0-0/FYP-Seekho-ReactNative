import React , {useState,useEffect}from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import {useUser} from '../../../UserContext';
import {
  getFirestore,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import { COLORS } from '../../theme/colors';
const Thread = ({ title, buttonText1, buttonText2, profilePic, text1, text2 }) => {
  const { user } = useUser();
  const [userImage, setUserImage] = useState(null);
  useEffect(() => {
    if (user?.email) {
      fetchUserData(user?.email);
    }
  }, [user?.email]);
  
  const fetchUserData = async (email) => {
    try {
      const db = getFirestore();  
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('Email', '==', email));
      const querySnapshot = await getDocs(q);
  
      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
     
        setUserImage(userData.ImageUri); // Set user image if available
        console.log(userImage);
      } else {
        console.log('No user found with the provided email.');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
  return (
    
    <View style={styles.card}>
      <View style={styles.header}>


      <Image source={userImage ? { uri: userImage } : require('../../assets/images/avatar.png')} style={styles.profilePic} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.text}>{text1}</Text>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>{buttonText1}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>{buttonText2}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.separator} />
      <Text style={styles.text}>{text2}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 40,
    padding: 20,
    marginBottom: 10,
    margin:20,
    height: '100%'

  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderMedium,
    marginVertical: 10,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 5,
    padding: 5,
    width: '48%',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
  },
  text: {
    fontSize: 14,
    marginBottom: 5,
    color: COLORS.textPrimary,
  },
});

export default  Thread;
