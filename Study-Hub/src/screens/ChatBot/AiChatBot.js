//import liraries
import 'react-native-get-random-values';
import React, {useState, useCallback, useEffect} from 'react';
import {GiftedChat, Bubble, Send, InputToolbar, Composer} from 'react-native-gifted-chat';
import Feather from 'react-native-vector-icons/Feather';
import {View, Text, StyleSheet, SafeAreaView, Image, Animated, Pressable} from 'react-native';
import axios from 'axios';
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import {useUser} from '../../../UserContext';
import {v4 as uuidv4} from 'uuid';
import {COLORS} from '../../theme/colors';
import {GROQ_API_KEY} from '../../config/apiKeys';

const SendButton = (props) => (
  <Send {...props} containerStyle={sendBtnContainer}>
    <View style={sendBtnStyle}>
      <Feather name="send" size={18} color={COLORS.textWhite} />
    </View>
  </Send>
);

const sendBtnContainer = {justifyContent: 'center', alignItems: 'center', paddingRight: 0};
const sendBtnStyle = {
  width: 44, height: 44, borderRadius: 22,
  backgroundColor: COLORS.primary,
  justifyContent: 'center', alignItems: 'center',
  elevation: 4,
  shadowColor: COLORS.primaryDark,
  shadowOffset: {width: 0, height: 2},
  shadowOpacity: 0.35,
  shadowRadius: 4,
};

// create a component
const AiChatBot = () => {
  const {user} = useUser();
  const [userImage, setUserImage] = useState(null);
  const [userName, setUserName] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setLoading] = useState(false);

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
          setUserName(userData.Name);
          console.log(userImage);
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
    myPrompt('hey');
  }, [user?.email]);

  const myPrompt = text => {
    const url = 'https://api.groq.com/openai/v1/chat/completions';
    const data = {
      model: 'llama-3.3-70b-versatile',
      messages: [
        {role: 'system', content: 'You are a helpful study assistant. Give short, clear answers.'},
        {role: 'user', content: text},
      ],
      temperature: 0.7,
    };
    setLoading(true);
    axios
      .post(url, data, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
      })
      .then(res => {
        const result = res.data.choices[0].message.content;
        const my_value = [
          {
            _id: uuidv4(),
            text: result,
            createdAt: new Date(),
            user: {
              _id: 1,
              name: 'system',
              avatar: require('../../assets/images/chatbot1.png'),
            },
          },
        ];
        setMessages(previousMessages =>
          GiftedChat.append(previousMessages, my_value),
        );
        setLoading(false);
      })
      .catch(error => {
        const status = error?.response?.status;
        const data = error?.response?.data;
        const apiMsg =
          data?.error?.message ||
          data?.message ||
          data?.detail ||
          JSON.stringify(data);
        console.log('ChatBot error full:', JSON.stringify(data));
        const msg = `${status}: ${apiMsg || error?.message || 'Unknown error'}`;
        alert(msg);
        setLoading(false);
      });
  };

  const onSend = useCallback((messages = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, messages),
    );
    myPrompt(messages[0]?.text);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerAvatarBg}>
          <Image
            source={require('../../assets/images/chatbot1.png')}
            style={styles.headerAvatar}
            tintColor={COLORS.textWhite}
          />
        </View>
        <Text style={styles.headerTitle}>Helpbot</Text>
      </View>

      <SafeAreaView style={styles.chatArea}>
        <GiftedChat
          isTyping={isLoading}
          messages={messages}
          onSend={messages => onSend(messages)}
          showUserAvatar={false}
          user={{
            _id: 2,
            avatar: userImage
              ? {uri: userImage}
              : require('../../assets/images/avatar.png'),
            name: 'user',
          }}
          renderAvatar={null}
          renderBubble={props => {
            const isLastUserMsg =
              props.position === 'right' &&
              (!props.nextMessage ||
                props.nextMessage?.user?._id !== props.currentMessage?.user?._id);
            const avatarSrc = userImage
              ? {uri: userImage}
              : require('../../assets/images/avatar.png');
            return (
              <View style={props.position === 'right' ? {alignItems: 'flex-end'} : {}}>
                <Bubble
                  {...props}
                  wrapperStyle={{
                    right: {
                      backgroundColor: COLORS.primary,
                      borderRadius: 16,
                      padding: 2,
                    },
                    left: {
                      backgroundColor: COLORS.surface,
                      borderRadius: 16,
                      borderWidth: 1.5,
                      borderColor: COLORS.primary,
                      padding: 8,
                    },
                  }}
                  textStyle={{
                    right: {color: COLORS.textWhite},
                    left: {color: COLORS.textPrimary},
                  }}
                />
                {isLastUserMsg && (
                  <Image source={avatarSrc} style={styles.avatarSmall} />
                )}
              </View>
            );
          }}
          renderSend={props => <SendButton {...props} />}
          renderInputToolbar={props => (
            <InputToolbar
              {...props}
              containerStyle={[styles.inputToolbar, {backgroundColor: 'transparent', borderTopWidth: 0, borderWidth: 0}]}
              primaryStyle={styles.inputPrimary}
            />
          )}
          renderComposer={props => (
            <Composer
              {...props}
              textInputStyle={styles.inputText}
              placeholderTextColor={COLORS.textPlaceholder}
              composerHeight={40}
            />
          )}
          messagesContainerStyle={{ paddingBottom: 16 }}
          placeholder="Type a message..."
        />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    height: 72,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    elevation: 6,
    paddingTop: 10,
  },
  headerAvatarBg: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primaryDeeper,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerAvatar: {
    width: 26,
    height: 26,
    tintColor: COLORS.textWhite,
  },
  headerTitle: {
    color: COLORS.textWhite,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  chatArea: {
    flex: 1,
  },
  avatarWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginTop: 4,
    marginRight: 4,
    alignSelf: 'flex-end',
  },
  inputToolbar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderMedium,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  inputPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingLeft: 14,
    paddingRight: 1,
    minHeight: 46,
    overflow: 'hidden',
  },
  inputText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    backgroundColor: 'transparent',
    marginTop: 0,
    paddingTop: 0,
  },
  sendContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 8,
  },
});

export default AiChatBot;
