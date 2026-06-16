import React, { useEffect, useState } from 'react';
import { Text, View, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../theme/colors';

const Main = ({ navigation }) => {
    const [users, setUsers] = useState([]);
    const [currentUserPhone, setCurrentUserPhone] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'users'));
                const fetchedUsers = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setUsers(fetchedUsers);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };
        fetchUsers();
    }, []);


    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('ChatScreen', {
                            recipientPhone: item.Phone,
                            recipientName: item.UserName,
                            currentUserPhone: currentUserPhone
                        })}
                    >
                        <View style={styles.userInfo}>
                            <Feather name="user" size={20} color={COLORS.textWhite} />
                            <Text style={styles.userName}>{item.UserName}</Text>
                        </View>
                        <View style={styles.userInfo}>
                            <Feather name="phone" size={20} color={COLORS.textWhite} />
                            <Text style={styles.userPhone}>{item.Phone}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.surface,
    },
    card: {
        padding: 20,
        margin: 10,
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        borderRadius: 10,
        backgroundColor: COLORS.background,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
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
});

export default Main;