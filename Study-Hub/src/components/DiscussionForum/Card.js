import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { collection, doc, updateDoc, getDocs, query, where, getDoc, deleteDoc } from 'firebase/firestore';
import { Alert } from 'react-native';
import { db } from '../../../firebase';
import { useUser } from '../../../UserContext';
import { COLORS } from '../../theme/colors';


const Card = ({
  title,
  buttonText1,
  buttonText2,
  profilePic,
  text1,
  text2,
  threadId,
  authorEmail,
  onDelete,
}) => {
  const { user } = useUser();
  const [userImage, setUserImage] = useState(null);
  const [comments, setComments] = useState([]);
  const [liked, setLiked] = useState(false);
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (user?.email) {
      fetchUserImage(user?.email);
      fetchComments();
    }
  }, [user?.email]);

  const fetchUserImage = async email => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('Email', '==', email));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        setUserImage(userData.ImageUri);
      } else {
        console.log('No user found with the provided email.');
      }
    } catch (error) {
      console.error('Error fetching user image:', error);
    }
  };


const fetchComments = async () => {
  try {
    const threadDocRef = doc(db, 'threadData', threadId);  // Get a reference to the document
    const docSnap = await getDoc(threadDocRef);  // Use getDoc to fetch the document snapshot

    if (docSnap.exists()) {
      setComments(docSnap.data().comments || []);  // Check if the document exists and then access its data
    } else {
      console.log("No such document!");
    }
  } catch (error) {
    console.error('Error fetching comments:', error);
  }
};


  const handleLike = async () => {
    try {
      const threadDocRef = doc(db, 'threadData', threadId);
      await updateDoc(threadDocRef, {
        likesCount: text1.likesCount + 1, // This assumes text1 is an object with likesCount
      });
      setLiked(true);
    } catch (error) {
      console.error('Error updating likes count:', error);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Thread',
      'Are you sure you want to delete this thread? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'threadData', threadId));
              if (onDelete) onDelete();
            } catch (error) {
              console.error('Error deleting thread:', error);
              Alert.alert('Error', 'Failed to delete thread. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleReply = () => {
    setReplying(!replying);
  };

  const handleSendComment = async () => {
    try {
      const threadDocRef = doc(db, 'threadData', threadId);
      const updatedComments = [...comments, replyText];
      await updateDoc(threadDocRef, {
        comments: updatedComments,
      });
      setComments(updatedComments);
      setReplying(false);
      setReplyText('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {userImage ? (
          <Image source={{uri: userImage}} style={styles.profileImage} />
        ) : (
          <Image
            source={require('../../assets/images/avatar.png')}
            style={styles.profileImage}
          />
        )}
        <Text style={styles.title}>{title}</Text>
      </View>

      <Text style={styles.text}>{text1}</Text>
      <Text style={styles.hashtag}>Hashtags: {text2}</Text>
      <View style={styles.separator} />

      {/* Display comments */}
      {comments.map((comment, index) => (
        <Text key={index} style={styles.commentText}>{comment}</Text>
      ))}

      {/* Like and Delete Icons */}
      <View style={styles.iconsContainer}>
        <TouchableOpacity style={styles.icon} onPress={handleLike}>
          <FontAwesome
            name={liked ? 'heart' : 'heart-o'}
            size={20}
            color={liked ? COLORS.errorLight : COLORS.textLight}
          />
        </TouchableOpacity>
        {(!authorEmail || user?.email === authorEmail) && (
          <TouchableOpacity style={styles.icon} onPress={handleDelete}>
            <FontAwesome name="trash" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  profileImage:{
    zIndex:-999,
    backgroundColor:COLORS.gray300,
    width: 50,
    height: 50,
    borderRadius: 30, 
     
  }, 
  commentText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 5,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: -5,
    margin: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  title: {
    flex: 1,
    marginHorizontal: 15,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    flexWrap: 'wrap',
  },
  smallText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 5,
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
  hashtag: {
    fontSize: 14,
    marginBottom: 5,
    color: COLORS.primary,
    fontWeight: '600',
  },
  iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 0,
  },
  icon: {
    marginLeft: 10,
  },
  replyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  replyInput: {
    flex: 1,
    backgroundColor: COLORS.surfaceBlue,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  replyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 5,
    padding: 15,
  },
  replyButtonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
  },
});

export default Card;
