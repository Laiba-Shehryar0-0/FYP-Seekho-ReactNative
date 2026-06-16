import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GiftedChat, Bubble, Send, InputToolbar, Composer } from 'react-native-gifted-chat';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Animated, Pressable } from 'react-native';
import {
    collection, addDoc, onSnapshot,
    doc, setDoc, updateDoc, arrayRemove, arrayUnion,
} from 'firebase/firestore';
import { db } from '../../../firebase';
import Feather from 'react-native-vector-icons/Feather';
import { useUser } from '../../../UserContext';
import { COLORS } from '../../theme/colors';

const SendButton = (props) => (
  <Send {...props} containerStyle={{justifyContent: 'center', alignItems: 'center', paddingRight: 6}}>
    <View style={sendBtnStyle}>
      <Feather name="send" size={18} color={COLORS.textWhite} />
    </View>
  </Send>
);

const sendBtnStyle = {
  width: 36, height: 36, borderRadius: 18,
  backgroundColor: COLORS.primary,
  justifyContent: 'center', alignItems: 'center',
  elevation: 4,
  shadowColor: COLORS.primaryDark,
  shadowOffset: {width: 0, height: 2},
  shadowOpacity: 0.35,
  shadowRadius: 4,
};

const ChatScreen = ({ route, navigation }) => {
    const { recipientEmail, recipientName } = route.params;
    const { user } = useUser();
    const [messages, setMessages] = useState([]);

    // Stable chatId — lowercase + sorted so both users always get identical key
    const chatId = useMemo(() => {
        const myEmail = (user?.email || '').toLowerCase().trim();
        const theirEmail = (recipientEmail || '').toLowerCase().trim();
        console.log('ChatScreen chatId:', [myEmail, theirEmail].sort().join('_'), '| me:', myEmail, '| them:', theirEmail);
        return [myEmail, theirEmail].sort().join('_');
    }, [user?.email, recipientEmail]);

    // Warn early if emails are missing
    useEffect(() => {
        if (!user?.email || !recipientEmail) {
            Alert.alert('Error', `Missing email — me: ${user?.email}, them: ${recipientEmail}`);
        }
    }, []);


    // Mark as read when chat is opened
    useEffect(() => {
        if (!user?.email || !chatId) return;
        const chatDocRef = doc(db, 'directMessages', chatId);
        updateDoc(chatDocRef, { unreadFor: arrayRemove(user?.email) }).catch(() => {});
    }, [chatId]);

    // Real-time listener — refs computed inside effect to avoid stale closures
    useEffect(() => {
        if (!chatId || !user?.email || !recipientEmail) return;

        const messagesRef = collection(db, 'directMessages', chatId, 'messages');

        const unsubscribe = onSnapshot(
            messagesRef,
            (snapshot) => {
                const msgs = snapshot.docs
                    .map(docSnap => {
                        const data = docSnap.data();
                        let createdAt = new Date();
                        if (data.createdAt) {
                            createdAt = typeof data.createdAt.toDate === 'function'
                                ? data.createdAt.toDate()
                                : new Date(data.createdAt);
                        }
                        return {
                            _id: docSnap.id,
                            text: data.text || '',
                            createdAt,
                            user: {
                                _id: data.senderEmail,
                                name: data.senderEmail,
                            },
                        };
                    })
                    .sort((a, b) => b.createdAt - a.createdAt);
                setMessages(msgs);
            },
            (error) => {
                console.error('Listener error:', error.code, error.message);
                Alert.alert('Listener Error', error.message);
            }
        );

        return () => unsubscribe();
    }, [chatId]);

    const onSend = useCallback(async (newMessages = []) => {
        if (!user?.email || !recipientEmail) {
            Alert.alert('Error', 'Cannot send — email missing.');
            return;
        }

        const msg = newMessages[0];
        // Compute refs fresh inside callback — no stale closure risk
        const messagesRef = collection(db, 'directMessages', chatId, 'messages');
        const chatDocRef = doc(db, 'directMessages', chatId);

        try {
            await addDoc(messagesRef, {
                chatId,
                text: msg.text,
                createdAt: new Date(),
                senderEmail: user?.email,
                recipientEmail,
            });

            // Update chat metadata + unread indicator
            await setDoc(chatDocRef, {
                participants: [user?.email, recipientEmail],
                lastMessage: msg.text,
                lastUpdated: new Date(),
                unreadFor: arrayUnion(recipientEmail),
            }, { merge: true });

        } catch (error) {
            console.error('Send failed:', error.code, error.message);
            Alert.alert('Send Failed', `${error.code}: ${error.message}`);
        }
    }, [chatId, user?.email, recipientEmail]);

    const renderSend = (props) => <SendButton {...props} />;

    const renderBubble = (props) => (
        <Bubble
            {...props}
            wrapperStyle={{
                right: { backgroundColor: COLORS.primary },
                left: { backgroundColor: COLORS.surfaceLight },
            }}
            textStyle={{
                right: { color: COLORS.textWhite },
                left: { color: COLORS.textPrimary },
            }}
        />
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
                    <Feather name="arrow-left" size={22} color={COLORS.textWhite} />
                </TouchableOpacity>
                <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{recipientName}</Text>
                    <Text style={styles.headerDebug} numberOfLines={1}>{recipientEmail}</Text>
                </View>
                <TouchableOpacity
                    style={styles.headerBtn}
                    onPress={() => navigation.navigate('CallScreen', {
                        roomName: chatId,
                        displayName: recipientName,
                        isGroup: false,
                    })}>
                    <Feather name="phone" size={20} color={COLORS.textWhite} />
                </TouchableOpacity>
            </View>
            <GiftedChat
                messages={messages}
                onSend={msgs => onSend(msgs)}
                user={{ _id: user?.email }}
                renderBubble={renderBubble}
                renderSend={renderSend}
                renderInputToolbar={props => (
                  <InputToolbar
                    {...props}
                    containerStyle={styles.inputToolbar}
                    primaryStyle={styles.inputPrimary}
                  />
                )}
                renderComposer={props => (
                  <Composer
                    {...props}
                    textInputStyle={styles.inputText}
                    composerHeight={40}
                  />
                )}
                placeholder="Type a message..."
                messagesContainerStyle={{paddingBottom: 20}}
                alwaysShowSend
                scrollToBottom
                scrollToBottomComponent={() => (
                    <Feather name="chevron-down" size={24} color={COLORS.primary} />
                )}
                textInputStyle={{ color: COLORS.textPrimary }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.surface },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 12,
        paddingTop: 16,
    },
    headerBtn: { padding: 6, width: 36 },
    headerTitle: {
        color: COLORS.textWhite,
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    headerDebug: {
        color: COLORS.overlayWhite70,
        fontSize: 9,
        textAlign: 'center',
    },
    inputToolbar: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        paddingHorizontal: 10,
        paddingVertical: 8,
        elevation: 0,
        shadowOpacity: 0,
    },
    inputPrimary: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        borderRadius: 24,
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        paddingLeft: 14,
        paddingRight: 4,
        minHeight: 46,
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
        marginHorizontal: 10,
        marginBottom: 5,
    },
});

export default ChatScreen;
