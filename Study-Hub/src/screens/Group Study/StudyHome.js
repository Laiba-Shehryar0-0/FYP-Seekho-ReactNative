import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions, FlatList, Alert, Linking, Modal, TextInput, RefreshControl } from 'react-native';
import { collection, getDocs, doc, setDoc, updateDoc, deleteField, query, where, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { useUser } from '../../../UserContext';
import Feather from 'react-native-vector-icons/Feather';
import { db } from '../../../firebase';
import teachersImage from '../../assets/images/teacher.png';
import studentsImage from '../../assets/images/student.png';
import groupsImage from '../../assets/images/diversity.png';
import onlineCoursesImage from '../../assets/images/courses.png';
import { COLORS } from '../../theme/colors';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const categories = [
    { name: 'Teachers', image: teachersImage },
    { name: 'Students', image: studentsImage },
    { name: 'Groups', image: groupsImage },
    { name: 'Online Courses', image: onlineCoursesImage },
];

const createEmptyGroups = () => {
    const groupNames = ['DSA Group', 'OS Group', 'AI Group'];
    return groupNames.map(name => ({
        name,
        members: {},
    }));
};

const StudyHome = ({ navigation }) => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0].name);
    const { user } = useUser();
    const [userImage, setUserImage] = useState(null);
    const [userName, setUserName] = useState('');
    const [students, setStudents] = useState([]);
    const [groups, setGroups] = useState(createEmptyGroups());
    const [allUsers, setAllUsers] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [unreadEmails, setUnreadEmails] = useState(new Set());

    // Subscribe to unread DMs
    useEffect(() => {
        if (!user?.email) return;
        const q = query(collection(db, 'directMessages'), where('participants', 'array-contains', user?.email));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const unread = new Set();
            snapshot.docs.forEach(d => {
                const data = d.data();
                if (Array.isArray(data.unreadFor) && data.unreadFor.includes(user?.email)) {
                    const other = data.participants?.find(p => p !== user?.email);
                    if (other) unread.add(other);
                }
            });
            setUnreadEmails(unread);
        });
        return () => unsubscribe();
    }, [user?.email]);

    useEffect(() => {
        const fetchUserDetails = async () => {
            try {
                const usersRef = collection(db, 'users');
                const q = query(usersRef, where('Email', '==', user?.email));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    const userData = querySnapshot.docs[0].data();
                    setUserImage(userData.ImageUri || '');
                    setUserName(userData.Name || 'Unknown');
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
    }, [user]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'users'));
                const all = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setStudents(all.filter(u => u.Role === 'student'));
                setAllUsers(all.filter(u => u.Role === 'student' || u.Role === 'teacher'));
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };
        fetchUsers();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'groups'), (snapshot) => {
            const fetched = snapshot.docs.map(d => ({ name: d.id, ...d.data(), members: d.data().members || {} }));
            setGroups(fetched.length > 0 ? fetched : createEmptyGroups());
        }, (error) => {
            console.error('Error listening to groups:', error);
        });
        return () => unsubscribe();
    }, []);

    const handleJoinGroup = async (group) => {
        try {
            const userPhone = user.Phone || 'N/A';
            const userImageUri = user.ImageUri || '';

            const groupRef = doc(db, 'groups', group.name);
            await setDoc(groupRef, {
                members: {
                    ...group.members,
                    [user?.uid]: {
                        username: userName,
                        phoneNumber: userPhone,
                        imageUri: userImageUri,
                    }
                }
            }, { merge: true });

            group.members[user?.uid] = {
                username: userName,
                phoneNumber: userPhone,
                imageUri: userImageUri,
            };

            setGroups(groups.map(g => g.name === group.name ? group : g));
        } catch (error) {
            console.error('Error joining group:', error);
            Alert.alert('Error', 'Failed to join group. Please try again.');
        }
    };

    const handleLeaveGroup = async (group) => {
        Alert.alert('Leave Group', `Are you sure you want to leave "${group.name}"?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Leave', style: 'destructive', onPress: async () => {
                    try {
                        const groupRef = doc(db, 'groups', group.name);
                        await updateDoc(groupRef, { [`members.${user?.uid}`]: deleteField() });
                    } catch (error) {
                        console.error('Error leaving group:', error);
                        Alert.alert('Error', 'Failed to leave group. Please try again.');
                    }
                }
            }
        ]);
    };

    const handleCreateGroup = async (groupName, selectedMembers) => {
        if (!groupName.trim()) { Alert.alert('Error', 'Please enter a group name'); return; }
        try {
            const members = {};
            selectedMembers.forEach(m => {
                members[m.id] = { username: m.Name, phoneNumber: m.Phone || '', imageUri: m.ImageUri || '' };
            });
            members[user?.uid] = { username: userName, phoneNumber: '', imageUri: userImage || '' };
            const groupRef = doc(db, 'groups', groupName.trim());
            await setDoc(groupRef, { name: groupName.trim(), members, createdBy: user?.uid, createdAt: serverTimestamp() }, { merge: true });
            const newGroup = { name: groupName.trim(), members };
            setGroups(prev => [...prev.filter(g => g.name !== groupName.trim()), newGroup]);
            Alert.alert('Success', `Group "${groupName}" created!`);
        } catch (error) {
            console.error('Error creating group:', error);
            Alert.alert('Error', 'Failed to create group. Please try again.');
        }
    };

    const content = useMemo(() => {
        switch (selectedCategory) {
            case 'Teachers':
                return <TeachersContent navigation={navigation} unreadEmails={unreadEmails} />;
            case 'Students':
                return <StudentsContent students={students} navigation={navigation} unreadEmails={unreadEmails} />;
            case 'Groups':
                return <GroupsContent groups={groups} setGroups={setGroups} navigation={navigation} user={user} handleJoinGroup={handleJoinGroup} handleLeaveGroup={handleLeaveGroup} allUsers={allUsers} handleCreateGroup={handleCreateGroup} refreshing={refreshing} setRefreshing={setRefreshing} />;
            case 'Online Courses':
                return <OnlineCoursesContent />;
            default:
                return null;
        }
    }, [selectedCategory, navigation, students, groups, user, handleJoinGroup]);

    return (
        <View style={styles.mainContent}>
            <View style={styles.headerContainer}>
                <View style={styles.header}>
                    <View style={styles.row}>
                        <TouchableOpacity style={styles.userIcon}>
                            <Image source={userImage ? { uri: userImage } : require('../../assets/images/avatar.png')} style={styles.avatar} />
                        </TouchableOpacity>
                        <Text style={styles.title}>Focus Groups</Text>
                        <View></View>
                    </View>
                </View>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoriesScrollView}
                    contentContainerStyle={styles.categoriesContentContainer}
                >
                    {categories.map((category, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => setSelectedCategory(category.name)}
                            style={styles.categoryItem}
                        >
                            <View style={styles.categoryContent}>
                                <View style={styles.categoryIconContainer}>
                                    <Image source={category.image} style={category.name === 'Groups' ? styles.categoryImageLargeIcon : styles.categoryImage} />
                                </View>
                                <Text
                                    style={[
                                        styles.categoryText,
                                        selectedCategory === category.name && styles.categoryTextSelected,
                                    ]}
                                >
                                    {category.name}
                                </Text>
                            </View>
                            {selectedCategory === category.name && (
                                <View style={styles.selectedIndicatorContainer}>
                                    <View style={styles.selectedIndicator} />
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
            {content}
        </View>
    );
};

const TeachersContent = ({ navigation, unreadEmails }) => {
    const [teachers, setTeachers] = useState([]);

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'users'));
                const fetchedTeachers = querySnapshot.docs
                    .map(doc => ({ id: doc.id, ...doc.data() }))
                    .filter(user => user.Role === 'teacher');
                setTeachers(fetchedTeachers);
            } catch (error) {
                console.error('Error fetching teachers:', error);
            }
        };
        fetchTeachers();
    }, []);

    return (
        <View style={styles.content}>
            <Image source={require('../../assets/images/teacher.png')} style={styles.categoryImageLarge} />
            <FlatList
                data={teachers}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate('ChatScreen', {
                        recipientEmail: (item.Email || item.email || '').toLowerCase().trim(),
                        recipientName: item.Name,
                    })}>
                        <View style={styles.studentCard}>
                            <View style={styles.cardRow}>
                                <View style={styles.userInfo}>
                                    <Feather name="user" size={20} color={COLORS.textPrimary} />
                                    <Text style={styles.userName}>{item.Name}</Text>
                                </View>
                                {unreadEmails?.has(item.Email) && <View style={styles.unreadDot} />}
                            </View>
                            <View style={styles.userInfo}>
                                <Feather name="phone" size={20} color={COLORS.textPrimary} />
                                <Text style={styles.userPhone}>{item.Phone}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const StudentsContent = ({ students, navigation, unreadEmails }) => {
    return (
        <View style={styles.content}>
            <Image source={require('../../assets/images/student.png')} style={styles.categoryImageLarge} />
            <FlatList
                data={students}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('ChatScreen', {
                            recipientEmail: (item.Email || item.email || '').toLowerCase().trim(),
                            recipientName: item.Name,
                        })}
                    >
                        <View style={styles.studentCard}>
                            <View style={styles.cardRow}>
                                <View style={styles.userInfo}>
                                    <Feather name="user" size={20} color={COLORS.textPrimary} />
                                    <Text style={styles.userName}>{item.Name}</Text>
                                </View>
                                {unreadEmails?.has(item.Email) && <View style={styles.unreadDot} />}
                            </View>
                            <View style={styles.userInfo}>
                                <Feather name="phone" size={20} color={COLORS.textPrimary} />
                                <Text style={styles.userPhone}>{item.Phone}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};


const GroupsContent = ({ groups, setGroups, navigation, user, handleJoinGroup, handleLeaveGroup, allUsers, handleCreateGroup, refreshing, setRefreshing }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [groupName, setGroupName] = useState('');
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [search, setSearch] = useState('');

    const filteredUsers = allUsers.filter(u =>
        u.Name?.toLowerCase().includes(search.toLowerCase()) ||
        u.Role?.toLowerCase().includes(search.toLowerCase())
    );

    const toggleMember = (member) => {
        setSelectedMembers(prev =>
            prev.find(m => m.id === member.id)
                ? prev.filter(m => m.id !== member.id)
                : [...prev, member]
        );
    };

    const onCreate = async () => {
        await handleCreateGroup(groupName, selectedMembers);
        setModalVisible(false);
        setGroupName('');
        setSelectedMembers([]);
        setSearch('');
    };

    return (
        <View style={{ flex: 1 }}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: 100 }}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); }} colors={[COLORS.primary]} />}
            >
                <View style={styles.content}>
                    <Image source={require('../../assets/images/diversity.png')} style={styles.categoryImageLarge} />

                    <TouchableOpacity style={styles.createGroupBtn} onPress={() => setModalVisible(true)}>
                        <Feather name="plus-circle" size={20} color={COLORS.textWhite} />
                        <Text style={styles.createGroupBtnText}>Create Group</Text>
                    </TouchableOpacity>

                    {groups.map(item => {
                        const isMember = Boolean(item.members[user?.uid]);
                        return (
                            <View key={item.name} style={styles.groupCard}>
                                <Feather name="users" size={24} color={COLORS.textPrimary} style={styles.groupIcon} />
                                <View style={styles.groupCardRow}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.groupCardTitle}>{item.name}</Text>
                                        <Text style={styles.groupCardSubtitle}>{Object.keys(item.members).length} members</Text>
                                        <View style={styles.avatarContainer}>
                                            {Object.values(item.members).map((member, index) => (
                                                <Image
                                                    key={index}
                                                    source={member.imageUri ? { uri: member.imageUri } : require('../../assets/images/avatar.png')}
                                                    style={styles.memberAvatar}
                                                />
                                            ))}
                                        </View>
                                    </View>
                                    {isMember ? (
                                        <TouchableOpacity style={styles.joinButton} onPress={() => navigation.navigate('GroupChatScreen', { group: item })}>
                                            <Text style={styles.joinButtonText}>Open Chat</Text>
                                        </TouchableOpacity>
                                    ) : (
                                        <TouchableOpacity style={styles.joinButton} onPress={() => handleJoinGroup(item)}>
                                            <Text style={styles.joinButtonText}>Join Group</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        );
                    })}
                </View>
            </ScrollView>

            {/* Create Group Modal */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Create New Group</Text>

                        <TextInput
                            style={styles.modalInput}
                            placeholder="Group name"
                            placeholderTextColor={COLORS.textPlaceholder}
                            value={groupName}
                            onChangeText={setGroupName}
                        />

                        <Text style={styles.modalSubTitle}>Add Members</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Search by name or role..."
                            placeholderTextColor={COLORS.textPlaceholder}
                            value={search}
                            onChangeText={setSearch}
                        />

                        <ScrollView style={{ maxHeight: 250 }}>
                            {filteredUsers.map(u => {
                                const isSelected = Boolean(selectedMembers.find(m => m.id === u.id));
                                return (
                                    <TouchableOpacity key={u.id} style={styles.memberRow} onPress={() => toggleMember(u)}>
                                        <View style={styles.memberRowLeft}>
                                            <Feather name={u.Role === 'teacher' ? 'book-open' : 'user'} size={18} color={COLORS.primary} />
                                            <View style={{ marginLeft: 10 }}>
                                                <Text style={styles.memberName}>{u.Name}</Text>
                                                <Text style={styles.memberRole}>{u.Role}</Text>
                                            </View>
                                        </View>
                                        <Feather
                                            name={isSelected ? 'check-circle' : 'circle'}
                                            size={22}
                                            color={isSelected ? COLORS.primary : COLORS.borderLight}
                                        />
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>

                        {selectedMembers.length > 0 && (
                            <Text style={styles.selectedCount}>{selectedMembers.length} member(s) selected</Text>
                        )}

                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => { setModalVisible(false); setGroupName(''); setSelectedMembers([]); setSearch(''); }}>
                                <Text style={styles.cancelBtnText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.confirmBtn} onPress={onCreate}>
                                <Text style={styles.confirmBtnText}>Create</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const OnlineCoursesContent = () => {
    const lectures = [
        { title: 'Lecture 1: Introduction to Data Structures and Algorithms', url: 'https://www.coursera.org/learn/data-structures' },
        { title: 'Lecture 2: Advanced Data Structures and Algorithm Design', url: 'https://www.coursera.org/specializations/data-structures-algorithms' },
        { title: 'Lecture 3: Understanding Linked Lists', url: 'https://www.udemy.com/course/data-structures-algorithms-with-javascript/' },
        { title: 'Lecture 4: Trees and Graphs', url: 'https://www.edx.org/course/data-structures-fundamentals' },
        { title: 'Lecture 5: Sorting Algorithms', url: 'https://www.udacity.com/course/data-structures-and-algorithms-nanodegree--nd256' },
        { title: 'Lecture 6: Dynamic Programming', url: 'https://www.coursera.org/learn/algorithms-part2' },
        { title: 'Lecture 7: Searching Algorithms', url: 'https://www.udemy.com/course/algorithms-and-data-structures-in-python/' },
        { title: 'Lecture 8: Hash Tables', url: 'https://www.coursera.org/learn/data-structures-optimizing-performance' },
        { title: 'Lecture 9: Graph Algorithms', url: 'https://www.udacity.com/course/algorithms-specialization--ud835' },
        { title: 'Lecture 10: Heaps and Priority Queues', url: 'https://www.edx.org/course/algorithms-design-and-analysis' },
        { title: 'Lecture 11: Introduction to Artificial Intelligence', url: 'https://www.coursera.org/learn/ai-for-everyone' },
        { title: 'Lecture 12: Neural Networks and Deep Learning', url: 'https://www.coursera.org/specializations/deep-learning' },
        { title: 'Lecture 13: Machine Learning Foundations', url: 'https://www.udacity.com/course/intro-to-machine-learning-with-tensorflow-nanodegree--nd230' },
        { title: 'Lecture 14: Natural Language Processing', url: 'https://www.udemy.com/course/natural-language-processing-with-python-nltk/' },
        { title: 'Lecture 15: Computer Vision', url: 'https://www.coursera.org/specializations/computer-vision' },
        { title: 'Lecture 16: Reinforcement Learning', url: 'https://www.edx.org/professional-certificate/microsoft-machine-learning-ai' },
        { title: 'Lecture 17: Deep Reinforcement Learning', url: 'https://www.udacity.com/course/deep-reinforcement-learning-nanodegree--nd893' },
        { title: 'Lecture 18: Generative Adversarial Networks (GANs)', url: 'https://www.coursera.org/learn/generative-adversarial-networks-gans' },
        { title: 'Lecture 19: Explainable AI', url: 'https://www.udacity.com/course/explainable-ai-xai--ud926' },
        { title: 'Lecture 20: AI for Medicine', url: 'https://www.coursera.org/specializations/ai-for-medicine' }
    ];
    
    return (
        <View style={styles.content}>
            <Image source={require('../../assets/images/courses.png')} style={styles.categoryImageLarge} />
            <ScrollView>
                {lectures.map((lecture, index) => (
                    <LectureLinkCard key={index} title={lecture.title} url={lecture.url} />
                ))}
            </ScrollView>
        </View>
    );
};

const LectureLinkCard = ({ title, url }) => (
    <TouchableOpacity style={styles.lectureCard} onPress={() => Linking.openURL(url)}>
        <Text style={styles.lectureTitle}>{title}</Text>
        <Feather name="external-link" size={20} color={COLORS.textPrimary} />
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    mainContent: {
        flex: 1,
    },
    headerContainer: {
        backgroundColor: COLORS.background,
        width: windowWidth,
    },
    scrollView: {
        flex: 1,
    },
    lectureCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: COLORS.borderMedium,
    },
    lectureTitle: {
        color: COLORS.textPrimary,
        fontWeight: 'bold',
        fontSize: 16,
        flex: 1,
        marginRight: 10,
    },
    categoryItem: {
        marginRight: 25,
        paddingVertical: 10,
    },
    categoryContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryIconContainer: {
        height: 65,
        justifyContent: 'center',
        alignItems: 'center',
    },
    categoryImage: {
        width: 50,
        height: 50,
        marginBottom: 5,
    },
    categoryImageLargeIcon: {
        width: 62,
        height: 62,
        marginBottom: 5,
    },
    header: {
        justifyContent: 'space-between',
        backgroundColor: COLORS.background,
        padding: 10,
        width: windowWidth,
        height: windowHeight * 0.11,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    userIcon: {
        marginRight: 10,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    categoryImageLarge: {
        width: windowWidth * 0.42,
        height: windowWidth * 0.42,
        alignSelf: 'center',
        marginBottom: 10,
    },
    title: {
        color: COLORS.textPrimary,
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    categoriesScrollView: {
        marginTop: 10,
        backgroundColor: COLORS.background,
        height: 115,
    },
    categoriesContentContainer: {
        paddingHorizontal: 10,
        alignItems: 'flex-start',
        marginLeft: 15,
    },
    categoryText: {
        color: COLORS.textPrimary,
        fontSize: 18,
    },
    categoryTextSelected: {
        color: COLORS.textPrimary,
        fontWeight: 'bold',
    },
    selectedIndicatorContainer: {
        alignItems: 'center',
    },
    selectedIndicator: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        marginTop: 2,
    },
    content: {
        flex: 1,
        padding: 10,
    },
    studentCard: {
        padding: 20,
        margin: 10,
        borderWidth: 1,
        borderColor: COLORS.borderMedium,
        borderRadius: 10,
        backgroundColor: COLORS.background,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    unreadDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.primary,
        marginLeft: 8,
    },
    userName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: COLORS.textPrimary,
        marginLeft: 10,
    },
    userPhone: {
        fontWeight: 'bold',
        fontSize: 16,
        color: COLORS.textPrimary,
        marginLeft: 10,
    },
    groupCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        padding: 10,
        marginVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.borderMedium,
        height: windowHeight * 0.2,
    },
    groupIcon: {
        marginRight: 10,
    },
    groupCardContent: {
        flex: 1,
    },
    groupCardRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    groupCardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    groupCardSubtitle: {
        fontSize: 14,
        color: COLORS.textPrimary,
    },
    avatarContainer: {
        flexDirection: 'row',
        marginTop: 5,
    },
    avatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        marginRight: 5,
    },
    joinButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 8,
        alignSelf: 'center',
        marginLeft: 10,
    },
    joinButtonText: {
        color: COLORS.surface,
        fontWeight: 'bold',
    },
    leaveButton: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 5,
        borderWidth: 1.5,
        borderColor: COLORS.error,
        alignSelf: 'flex-start',
    },
    leaveButtonText: {
        color: COLORS.error,
        fontWeight: 'bold',
    },
    memberAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        marginRight: 5,
    },
    createGroupBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignSelf: 'center',
        marginBottom: 16,
        gap: 8,
    },
    createGroupBtnText: {
        color: COLORS.textWhite,
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 8,
    },
    // Modal styles
    modalOverlay: {
        flex: 1,
        backgroundColor: COLORS.overlayDark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBox: {
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: 20,
        width: windowWidth * 0.9,
        maxHeight: windowHeight * 0.85,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.textDark,
        marginBottom: 14,
        textAlign: 'center',
    },
    modalSubTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textDark,
        marginTop: 12,
        marginBottom: 6,
    },
    modalInput: {
        borderWidth: 1.5,
        borderColor: COLORS.borderLight,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        fontSize: 15,
        color: COLORS.textDark,
        backgroundColor: COLORS.background,
        marginBottom: 4,
    },
    memberRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderMedium,
    },
    memberRowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    memberName: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.textDark,
    },
    memberRole: {
        fontSize: 12,
        color: COLORS.textGray,
        textTransform: 'capitalize',
    },
    selectedCount: {
        fontSize: 13,
        color: COLORS.primary,
        fontWeight: '600',
        marginTop: 8,
        textAlign: 'center',
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
        gap: 10,
    },
    cancelBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: COLORS.borderLight,
        alignItems: 'center',
    },
    cancelBtnText: {
        color: COLORS.textGray,
        fontWeight: '600',
        fontSize: 15,
    },
    confirmBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
    },
    confirmBtnText: {
        color: COLORS.textWhite,
        fontWeight: 'bold',
        fontSize: 15,
    },
});

export default StudyHome;
