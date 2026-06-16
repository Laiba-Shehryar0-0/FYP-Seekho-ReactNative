import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { COLORS } from '../../theme/colors';



const Card = ({ title, subtitle, avatars }) => {
    return (
        <View style={styles.cardContainer}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>
                </View>
                <View style={styles.avatarContainer}>
                    {avatars.map((avatar, index) => {
                        const isLastAvatar = index === avatars.length - 1;
                        return (
                            <View key={index} style={[styles.avatarWrapper, { zIndex: avatars.length - index }]}>
                                {isLastAvatar ? (
                                    <Image
                                        source={require('../../assets/plus.png')} // Replace with your local plus icon
                                        style={styles.avatarPlus}
                                    />
                                ) : (
                                    <Image
                                        source={{ uri: avatar }}
                                        style={styles.avatar}
                                    />
                                )}
                            </View>
                        );
                    })}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    card: {
        flexDirection: 'row', // Align title and avatars horizontally
        justifyContent: 'space-between', // Space between title and avatars
        alignItems: 'center', // Align items vertically in the center
        backgroundColor: COLORS.navyDeep,
        padding: 16,
        borderRadius: 8,
        height: 150, // Increased height of the card
    },
    header: {
        // Take up as much space as possible on the left
        flex: 1,
        marginRight: 8, // Ensure space between text and avatars
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        color: COLORS.textWhite, // Title color changed to white
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textWhite, // Subtitle color changed to white
        marginTop: 10, // Add space between title and subtitle
    },
    avatarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrapper: {
        // Allow the images to overlap by adjusting the marginLeft
        marginLeft: -8,
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: COLORS.textWhite, // To distinguish overlapping avatars
    },
    avatarPlus: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: COLORS.textWhite,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.borderLight, // Placeholder color for the plus icon
    },
});

export default Card;
