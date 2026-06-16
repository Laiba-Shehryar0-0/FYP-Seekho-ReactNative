import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../theme/colors';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const GroupStudySplashScreen = ({ navigation }) => {
    useEffect(() => {
        setTimeout(() => {
            navigation.replace('StudyHome'); // Replace 'NextScreen' with the name of your next screen
        }, 3000);
    }, []);

    return (
        <View style={styles.container}>
            <Image source={require('../../assets/images/study.png')} style={styles.logo} />
            <Text style={styles.quote}>Empowering each other through collaboration, we achieve more than we ever could alone.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: windowWidth * 0.9,
        height: windowHeight * 0.6,
        resizeMode: 'contain',
    },
    quote: {
        marginTop: 20,
        color: COLORS.textPrimary,
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});

export default GroupStudySplashScreen;
