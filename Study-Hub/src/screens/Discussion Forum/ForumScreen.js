import React, { useState,useEffect } from 'react';
import { View, ScrollView, StatusBar, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase';
import { useNavigation } from '@react-navigation/native';

import CreateThreadBar from '../../components/DiscussionForum/CreateThreadBar';
import SimpleHeader from '../../components/SimpleHeader';
import {useUser} from '../../../UserContext';
import { COLORS } from '../../theme/colors';

const ForumScreen = () => {
  const {user, setUserData} = useUser();
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState(null);

  const [threadTitle, setThreadTitle] = useState('');
  const [threadContent, setThreadContent] = useState('');
  const [threadHashtags, setThreadHashtags] = useState('');

  const navigation = useNavigation(); // Initialize navigation hook
 
  useEffect(() => {
    if (user?.email) {
      fetchUserData(user?.email);
    }
  }, [user?.email]);
  
  const fetchUserData = async (email) => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('Email', '==', email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        setUserName(userData.Name);
        setUserImage(userData.ImageUri);
      } else {
        console.log('No user found with the provided email.');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
  

  const handlePostThread = async () => {
    try {    
      await addDoc(collection(db, 'threadData'), {
        id: `thread-${Math.random().toString(36).substr(2, 9)}`,
        title: threadTitle,
        content: threadContent,
        Name: userName,
        Image: userImage,
        hashtags: threadHashtags,
        email: user?.email,
      });


      console.log('userName');
      console.log('Thread posted successfully!');
      setThreadTitle('');
      setThreadContent('');
      setThreadHashtags(''); // Clear the input fields after posting
      navigateToExploreForums();


    } catch (error) {
      console.error('Error posting thread:', error);
    }


  };

 
  const navigateToExploreForums = () => {
    navigation.navigate('ExploreForums');
  };

  return (
    <View style={styles.container1}>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBlueMid} />
        <SimpleHeader headerText="Online Community" />
        <CreateThreadBar
          onPressPost={handlePostThread}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container1: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    backgroundColor: COLORS.background,
  },
  orangeBox: {
    backgroundColor: COLORS.primary,
    padding: 10,
    margin: 10,
    borderRadius: 5,
  },
  input: {
    backgroundColor: COLORS.surfaceBlue,
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
});

export default ForumScreen;
