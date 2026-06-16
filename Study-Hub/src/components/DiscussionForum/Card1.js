import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../../firebase';
import { COLORS } from '../../theme/colors';

const Card = ({ title, buttonText1, buttonText2, profilePic, text1, text2, threadId, navigateToExploreForums }) => {
  const [liked, setLiked] = useState(false);
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleLike = async () => {
    try {
      const threadDocRef = doc(db, 'threadData', threadId);
      await updateDoc(threadDocRef, {
        likesCount: text1.likesCount + 1 // Increment likes count by 1
      });
      setLiked(true);
    } catch (error) {
      console.error('Error updating likes count:', error);
    }
  };

  const handleReply = () => {
    setReplying(!replying);
  };

  const handleSendComment = async () => {
    try {
      const threadDocRef = doc(db, 'threadData', threadId);
      await updateDoc(threadDocRef, {
        comments: text1.comments ? [...text1.comments, replyText] : [replyText]
      });
      setReplying(false); // Hide comment text field after sending comment
      setReplyText('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleNavigateToExploreForums = () => {
    navigateToExploreForums();
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={profilePic} style={styles.profilePic} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.smallText}>Thread ID: {threadId}</Text>
      <Text style={styles.text}>{text1}</Text>
      <Text style={styles.text}>Hashtags: {text2}</Text>
      <View style={styles.separator} />

      {/* Like and Reply Icons */}
      <View style={styles.iconsContainer}>
        <TouchableOpacity style={styles.icon} onPress={handleLike}>
          <FontAwesome name={liked ? "heart" : "heart-o"} size={20} color={liked ? "red" : COLORS.surface} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon} onPress={handleReply}>
          <FontAwesome name="reply" size={20} color={COLORS.textWhite} />
        </TouchableOpacity>
      </View>

      {/* Reply Text Field */}
      {replying && (
        <View style={styles.replyContainer}>
          <TextInput
            style={styles.replyInput}
            placeholder="Write a reply..."
            value={replyText}
            onChangeText={setReplyText}
          />
          <TouchableOpacity style={styles.replyButton} onPress={handleSendComment}>
            <Text style={styles.replyButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      )}

      
      <TouchableOpacity style={styles.navigateButton} onPress={handleNavigateToExploreForums}>
        <Text style={styles.navigateButtonText}>Navigate to Explore Forums</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 40,
    padding: 20,
    marginBottom: 10,
    margin: 20,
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
  smallText: {
    fontSize: 10,
    color: COLORS.gray500,
    marginBottom: 5,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.textDeep,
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
  iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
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
    padding: 5,
  },
  replyButtonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
  },
  navigateButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  navigateButtonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
  },
});

export default Card;
