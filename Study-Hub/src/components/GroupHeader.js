import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { useUser } from '../../UserContext'; // Adjust the path as necessary
import Card from './Group Study/Card'; // Adjust the path as necessary
import { COLORS } from '../theme/colors';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const categories = ['Teachers', 'Students', 'Groups', 'Online Courses'];

const GroupHeader = () => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);
    const [content, setContent] = useState(null);

    const { user } = useUser();
    const [userImage, setUserImage] = useState(null);
    const [userName, setUserName] = useState('');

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
                    setUserName(userData.Name); // Set user name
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
    }, [user?.email]);

    useEffect(() => {
        switch (selectedCategory) {
            case 'Teachers':
                setContent(<TeachersContent />);
                break;
            case 'Students':
                setContent(<StudentsContent />);
                break;
            case 'Groups':
                setContent(<GroupsContent />);
                break;
            case 'Online Courses':
                setContent(<OnlineCoursesContent />);
                break;
            default:
                setContent(null);
        }
    }, [selectedCategory]);

    return (
        <View style={styles.mainContent}>
            <View style={styles.headerContainer}>
                <View style={styles.header}>
                    <View style={styles.row}>
                        <TouchableOpacity style={styles.userIcon}>
                            <Image source={userImage ? { uri: userImage } : require('../assets/images/avatar.png')} style={styles.avatar} />
                        </TouchableOpacity>
                        <Text style={styles.title}>{userName}</Text>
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
                            onPress={() => setSelectedCategory(category)}
                            style={styles.categoryItem}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === category && styles.categoryTextSelected,
                                ]}
                            >
                                {category}
                            </Text>
                            {selectedCategory === category && (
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

const TeachersContent = () => (
    <View style={styles.content}>
        <Card
            title="Teacher Group Title"
            subtitle="Teacher Group Subtitle"
            avatars={['https://example.com/avatar1.jpg', 'https://example.com/avatar2.jpg', 'https://example.com/avatar3.jpg']}
        />
        {/* Add more cards as needed */}
    </View>
);

const StudentsContent = () => (
    <View style={styles.content}>
        <Card
            title="Student Group Title"
            subtitle="Student Group Subtitle"
            avatars={['https://example.com/avatar1.jpg', 'https://example.com/avatar2.jpg', 'https://example.com/avatar3.jpg']}
        />
        {/* Add more cards as needed */}
    </View>
);

const GroupsContent = () => (
    <View style={styles.content}>
        <Card
            title="Group Title"
            subtitle="Group Subtitle"
            avatars={['https://example.com/avatar1.jpg', 'https://example.com/avatar2.jpg', 'https://example.com/avatar3.jpg']}
        />
        {/* Add more cards as needed */}
    </View>
);

const OnlineCoursesContent = () => (
    <View style={styles.content}>
        <Card
            title="Online Course Title"
            subtitle="Online Course Subtitle"
            avatars={['https://example.com/avatar1.jpg', 'https://example.com/avatar2.jpg', 'https://example.com/avatar3.jpg']}
        />
        {/* Add more cards as needed */}
    </View>
);

// Styles
const styles = StyleSheet.create({
    mainContent: {
        flex: 1,
    },
    headerContainer: {
        backgroundColor: COLORS.surface,
        width: windowWidth,
    },
    header: {
        justifyContent: 'space-between',
        backgroundColor: COLORS.surface,
        padding: 10,
        width: windowWidth,
        height: windowHeight * 0.12,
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
    title: {
        color: COLORS.textPrimary,
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    categoriesScrollView: {
        marginTop: 10,
        backgroundColor: COLORS.surface,
    },
    categoriesContentContainer: {
        paddingHorizontal: 10,
        alignItems: 'center',
    },
    categoryItem: {
        marginRight: 15,
        paddingVertical: 10,
    },
    categoryText: {
        color: COLORS.textSecondary,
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
        padding: 10,
    },
});

export default GroupHeader;
