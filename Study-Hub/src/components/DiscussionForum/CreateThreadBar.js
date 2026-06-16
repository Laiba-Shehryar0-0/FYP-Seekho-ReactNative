import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Alert,
} from 'react-native';
import {collection, addDoc, query, where, getDocs} from 'firebase/firestore';
import {db} from '../../../firebase';
import {useNavigation} from '@react-navigation/native';
import {useUser} from '../../../UserContext';
import { COLORS } from '../../theme/colors';

const CreateThreadBar = ({value, onChangeText, onPressPost}) => {
  const navigation = useNavigation();
  const {user, setUserData} = useUser();
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState(null);

  const [threadTitle, setThreadTitle] = useState('');
  const [threadContent, setThreadContent] = useState('');
  const [threadHashtags, setThreadHashtags] = useState('');
  useEffect(() => {
    if (user?.email) {
      fetchUserData(user?.email);
    }
  }, [user?.email]);

  const fetchUserData = async email => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('Email', '==', email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        setUserName(userData.Name);
        setUserImage(userData.ImageUri ?? null);
      } else {
        console.log('No user found with the provided email.');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const navigateToExploreForums = () => {
    navigation.navigate('ExploreForums');
  };

  const handlePostThread = async () => {
    if (!threadTitle.trim()) {
      Alert.alert('Validation', 'Please enter a thread title.');
      return;
    }
    if (!threadContent.trim()) {
      Alert.alert('Validation', 'Please enter some content for your thread.');
      return;
    }
    try {
      await addDoc(collection(db, 'threadData'), {
        id: `thread-${Math.random().toString(36).substr(2, 9)}`,
        title: threadTitle,
        content: threadContent,
        hashtags: threadHashtags,
        Name: userName,
        Image: userImage ?? null,
        createdAt: new Date(),
      });
      console.log('Thread posted successfully!');
      setThreadTitle('');
      setThreadContent('');
      setThreadHashtags('');
      Alert.alert('Success', 'Your thread has been posted!', [
        {text: 'View Threads', onPress: navigateToExploreForums},
        {text: 'Post Another', style: 'cancel'},
      ]);
    } catch (error) {
      console.error('Error posting thread:', error);
      Alert.alert('Error', 'Failed to post thread. Please try again.');
    }
  };
  return (
    <>
    <View style={styles.subcontainer}>
        <Text style={styles.input1}>Create New Thread</Text>
      </View>
    <View style={styles.container}>
 
<ScrollView contentContainerStyle={styles.scrollViewContent}>
     
      <View style={styles.container3}>
        <Text style={styles.txt}>Title</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Enter the title of your thread"
        value={threadTitle}
        multiline
        onChangeText={setThreadTitle}
      />
       <View style={styles.container3}>
        <Text style={styles.txt}>Add Hashtags</Text>
      </View>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Add hashtags"
        value={threadHashtags}
        onChangeText={setThreadHashtags}
      />
      <View style={styles.container3}>
        <Text style={styles.txt}>Content</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Write what is on your mind"
        value={threadContent}
        onChangeText={setThreadContent}
        multiline
      />
     
      <TouchableOpacity style={styles.postButtonGreen} onPress={handlePostThread}>
        <Text style={styles.buttonText}>Post</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.postButton}
        onPress={navigateToExploreForums}>
        <Text style={styles.buttonText}>View Threads</Text>
      </TouchableOpacity>
      </ScrollView>

    </View>
    </>
  );
};

const styles = StyleSheet.create({
  
  container: {
    backgroundColor: COLORS.surface,
    padding: 12,
    width: '92%',
    height: Platform.OS === 'ios' ? '62%' : '68%',
    borderRadius: 15,
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.borderMedium,
    elevation: 10,
  },
  subcontainer: {
    alignItems: 'center',
    marginTop: 35,
    marginBottom: Platform.OS === 'ios' ? 15 : 5,
  },
  container3: {
    borderRadius: 8,
    marginTop: 8,
    backgroundColor: COLORS.gray400,
    width: '100%',
  },
  txt: {
    fontSize: 15,
    color: COLORS.textSecondary,
    padding: 8,
  },
  input1: {
    alignSelf:'center',
    fontSize: 25,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    color: COLORS.textPrimary,
    width: '100%',
    minHeight: 30, // Adjust the height as needed
    textAlignVertical: 'top',
    
  },
  postButtonGreen: {
    backgroundColor: COLORS.success,
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  postButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
});

export default CreateThreadBar;
