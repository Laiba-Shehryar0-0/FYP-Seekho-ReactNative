import React, { useState, useEffect, useCallback } from 'react';
import { GiftedChat, Bubble, Send, InputToolbar, Composer } from 'react-native-gifted-chat';
import { StyleSheet, View, Text, Alert, TouchableOpacity, Modal, TextInput, Clipboard, Animated, Pressable } from 'react-native';
import { db } from '../../../firebase';
import { collection, addDoc, orderBy, onSnapshot, query, where, getDocs, doc, updateDoc, deleteDoc, deleteField, getFirestore, serverTimestamp } from 'firebase/firestore';
import Feather from 'react-native-vector-icons/Feather';
import { useUser } from '../../../UserContext';
import { COLORS } from '../../theme/colors';

// A simple function to generate a color from a string
const stringToColor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    let color = '#';
    for (let i = 0; i < 3; i++) {
        const value = (hash >> (i * 8)) & 0xff;
        color += ('00' + value.toString(16)).slice(-2);
    }
    return color;
};

const SendButton = (props) => {
  const scale = React.useRef(new Animated.Value(1)).current;
  const onPressIn = () => Animated.spring(scale, {toValue: 0.88, useNativeDriver: true, speed: 30}).start();
  const onPressOut = () => Animated.spring(scale, {toValue: 1, useNativeDriver: true, speed: 20}).start();
  return (
    <Send {...props} containerStyle={{justifyContent: 'center', alignItems: 'center', paddingRight: 6}}>
      <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
        <Animated.View style={[sendBtnStyle, {transform: [{scale}]}]}>
          <Feather name="send" size={18} color={COLORS.textWhite} />
        </Animated.View>
      </Pressable>
    </Send>
  );
};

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

const GroupChatScreen = ({ route, navigation }) => {
    const { group } = route.params;
    const { user } = useUser();
    const [messages, setMessages] = useState([]);
    const [userDetails, setUserDetails] = useState(null);
    const [name, setName] = useState('');
    const [image, setImage] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [editedText, setEditedText] = useState('');
    const [menuVisible, setMenuVisible] = useState(false);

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
                        setImage(userData.ImageUri || '');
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

    console.log('UserDetailss:', userDetails);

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
                Image: image,
                Email: email,
                Phone: phone,
            });
            Alert.alert('Success', 'Profile updated successfully.');
        } catch (error) {
            console.error('Error updating user details:', error);
            Alert.alert('Error', `Failed to update profile. ${error.message || 'Please try again.'}`);
        }
    };

    console.log('userdetails:', userDetails);
    console.log('name:', name);
    console.log('email:', email);
    console.log('phone:', phone);
    console.log('loading:', loading);

    // Assign default values if any field is undefined
    const userName = name || 'Unknown';
    console.log('UserF:', userName);
    const userPhone = phone || 'N/A';
    console.log('User Phone:', userPhone);
    const userAvatar = image || require('../../assets/images/avatar.png');

    useEffect(() => {
        const messagesRef = collection(db, 'groups', group.name, 'messages');
        const q = query(messagesRef, orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const newMessages = snapshot.docs.map((doc) => {
                const data = doc.data();
                const { _id, UserName, Name, Phone, avatar } = data.user || {};
                return {
                    _id: doc.id,
                    text: data.text,
                    createdAt: data.createdAt ? data.createdAt.toDate() : new Date(),
                    user: {
                        _id: _id || doc.id,
                        name: UserName || Name || 'Unknown',
                        phone: Phone || 'N/A',
                        avatar: avatar || require('../../assets/images/avatar.png'),
                    },
                };
            });
            setMessages(newMessages);
        });

        return () => unsubscribe();
    }, [group.name]);

    const onSend = useCallback(async (messages = []) => {
        const newMessage = messages[0];
        try {
            await addDoc(collection(db, 'groups', group.name, 'messages'), {
                text: newMessage.text,
                createdAt: serverTimestamp(),
                user: {
                    _id: user?.email,
                    UserName: userName,
                    Phone: userPhone,
                    avatar: typeof image === 'string' && image ? image : '',
                },
            });
        } catch (error) {
            console.error('Error sending message:', error);
            Alert.alert('Send Failed', error.message || 'Failed to send message.');
        }
    }, [group.name, user?.email, userName, userPhone, image]);

    const renderSend = (props) => <SendButton {...props} />;

    const handleDeleteMessage = async (message) => {
        try {
            const messageRef = doc(db, 'groups', group.name, 'messages', message._id);
            await deleteDoc(messageRef);
        } catch (error) {
            console.error('Error deleting message:', error);
            Alert.alert('Error', 'Failed to delete message. Please try again.');
        }
    };

    const handleEditMessage = async (message, newText) => {
        try {
            const messageRef = doc(db, 'groups', group.name, 'messages', message._id);
            await updateDoc(messageRef, {
                text: newText,
            });
        } catch (error) {
            console.error('Error editing message:', error);
            Alert.alert('Error', 'Failed to edit message. Please try again.');
        }
    };

    const handleClearMessages = async () => {
        try {
            const messagesRef = collection(db, 'groups', group.name, 'messages');
            const snapshot = await getDocs(messagesRef);
            const batch = getFirestore().batch();
            snapshot.docs.forEach((doc) => {
                batch.delete(doc.ref);
            });
            await batch.commit();
        } catch (error) {
            console.error('Error clearing messages:', error);
            Alert.alert('Error', 'Failed to clear messages. Please try again.');
        }
    };

    const handleLeaveGroup = () => {
        setMenuVisible(false);
        Alert.alert('Leave Group', `Are you sure you want to leave "${group.name}"?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Leave', style: 'destructive', onPress: async () => {
                    try {
                        const groupRef = doc(db, 'groups', group.name);
                        await updateDoc(groupRef, { [`members.${user?.uid}`]: deleteField() });
                        navigation.goBack();
                    } catch (error) {
                        console.error('Error leaving group:', error);
                        Alert.alert('Error', 'Failed to leave group. Please try again.');
                    }
                }
            }
        ]);
    };

    const renderBubble = (props) => {
        const isMyMsg = props.currentMessage.user._id === user?.email;
        return (
            <Bubble
                {...props}
                wrapperStyle={{
                    right: {
                        backgroundColor: COLORS.primary,
                        maxWidth: '80%',
                    },
                    left: {
                        backgroundColor: COLORS.surface,
                        borderWidth: 1,
                        borderColor: COLORS.borderMedium,
                        maxWidth: '80%',
                    },
                }}
                onLongPress={() => {
                    setSelectedMessage(props.currentMessage);
                    setEditedText(props.currentMessage.text);
                    setModalVisible(true);
                }}
                renderCustomView={(bubbleProps) => {
                    if (bubbleProps.currentMessage.user._id === user?.email) return null;
                    const rawName = bubbleProps.currentMessage.user.name || '';
                    const displayName = rawName.replace(/\s*\(.*?\)\s*/g, '').trim();
                    return (
                        <View style={styles.customView}>
                            <Text style={styles.usernameText} numberOfLines={1}>
                                {displayName}
                            </Text>
                        </View>
                    );
                }}
                textStyle={{
                    right: { color: COLORS.textWhite },
                    left: { color: COLORS.textPrimary },
                }}
            />
        );
    };

    const renderModal = () => (
        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
                setModalVisible(!modalVisible);
            }}
        >
            <View style={styles.modalView}>
                <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => {
                        Clipboard.setString(selectedMessage.text);
                        Alert.alert('Copied', 'Message copied to clipboard.');
                        setModalVisible(false);
                    }}
                >
                    <Text style={styles.modalText}>Copy Text</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => {
                        handleDeleteMessage(selectedMessage);
                        setModalVisible(false);
                    }}
                >
                    <Text style={styles.modalText}>Delete Message</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => {
                        handleClearMessages();
                        setModalVisible(false);
                    }}
                >
                    <Text style={styles.modalText}>Clear Window</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => {
                        handleEditMessage(selectedMessage, editedText);
                        setModalVisible(false);
                    }}
                >
                    <Text style={styles.modalText}>Edit Message</Text>
                </TouchableOpacity>
                <TextInput
                    style={styles.input}
                    value={editedText}
                    onChangeText={setEditedText}
                />
                <TouchableOpacity
                    style={styles.modalButtonClose}
                    onPress={() => setModalVisible(false)}
                >
                    <Text style={styles.modalText}>Cancel</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
                    <Feather name="arrow-left" size={22} color={COLORS.textWhite} />
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>{group.name}</Text>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <TouchableOpacity
                        style={[styles.headerBtn, {marginRight: 4}]}
                        onPress={() => navigation.navigate('CallScreen', {
                            roomName: `group_${group.name.replace(/\s+/g,'_')}`,
                            displayName: group.name,
                            isGroup: true,
                        })}>
                        <Feather name="phone" size={20} color={COLORS.textWhite} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.headerBtn}>
                        <Feather name="more-vertical" size={22} color={COLORS.textWhite} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Three-dot dropdown menu */}
            <Modal visible={menuVisible} transparent animationType="fade" onRequestClose={() => setMenuVisible(false)}>
                <TouchableOpacity style={styles.menuOverlay} activeOpacity={1} onPress={() => setMenuVisible(false)}>
                    <View style={styles.menuBox}>
                        <TouchableOpacity style={styles.menuItem} onPress={handleLeaveGroup}>
                            <Feather name="log-out" size={18} color={COLORS.error} />
                            <Text style={styles.menuItemTextDanger}>Leave Group</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            <GiftedChat
                messages={messages}
                onSend={messages => onSend(messages)}
                user={{
                    _id: user?.email,
                    name: userName,
                    phone: userPhone,
                    avatar: userAvatar,
                }}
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
                alwaysShowSend
                messagesContainerStyle={{paddingBottom: 20}}
                scrollToBottom
                scrollToBottomComponent={() => (
                    <Feather name="chevron-down" size={24} color={COLORS.navyDeep} />
                )}
                textInputStyle={{ color: COLORS.textPrimary }}
            />
            {renderModal()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.surface,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 12,
        paddingTop: 16,
    },
    headerBtn: {
        padding: 6,
    },
    headerTitle: {
        flex: 1,
        color: COLORS.textWhite,
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginHorizontal: 8,
    },
    menuOverlay: {
        flex: 1,
        backgroundColor: COLORS.overlayDark20,
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        paddingTop: 60,
        paddingRight: 10,
    },
    menuBox: {
        backgroundColor: COLORS.surface,
        borderRadius: 10,
        paddingVertical: 6,
        minWidth: 160,
        shadowColor: COLORS.textPrimary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        gap: 10,
    },
    menuItemTextDanger: {
        fontSize: 15,
        color: COLORS.error,
        fontWeight: '600',
        marginLeft: 8,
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
    sendingContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    customView: {
        marginBottom: 4,
        paddingLeft: 8,
        paddingTop: 4,
    },
    usernameText: {
        color: COLORS.primary,
        fontSize: 11,
        fontWeight: '600',
        maxWidth: '100%',
    },
    modalView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.overlayDark,
    },
    modalButton: {
        backgroundColor: COLORS.primary,
        padding: 10,
        marginVertical: 5,
        borderRadius: 5,
    },
    modalButtonClose: {
        backgroundColor: COLORS.hotPink,
        padding: 10,
        marginVertical: 5,
        borderRadius: 5,
    },
    modalText: {
        color: COLORS.textWhite,
        fontSize: 16,
    },
    input: {
        backgroundColor: COLORS.surface,
        padding: 10,
        borderRadius: 5,
        width: '80%',
        marginVertical: 10,
        color: COLORS.textPrimary,
    },
});

export default GroupChatScreen;
