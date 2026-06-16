import React from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';
import SimpleHeader from '../../components/SimpleHeader';
import Card from '../../components/DiscussionForum/Card';
import Header from '../../components/Header';
import Thread from '../../components/DiscussionForum/Thread';
import { COLORS } from '../../theme/colors';
const TrendingPosts = () => {



  return (
    <>
      <Header headerText="Trending Post" />
      <View style={styles.container}>
        
      </View>
      
      <ScrollView>
        <Thread
          title="Card Title 1"
          buttonText1="Button 1"
          buttonText2="Button 2"
          text1="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          text2="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
     
        {/* Add more Card components as needed */}
      </ScrollView>
      <TouchableOpacity style={styles.addButton} >
        <Text style={styles.plusSign}>+</Text>
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '95%',
    height: '20%',
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
    margin: 10,
    marginBottom: 20,
    justifyContent: 'flex-start',
    textAlign: 'center', // Center text horizontally
  },
  container2: {
    width: '100%',
    height: '10%', // Adjusted the height
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  text: {
    fontFamily: 'Poppins-Regular',
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginLeft: 30,
    marginTop: 7,
    marginBottom: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text1: {
    fontSize: 20,
    color: COLORS.textPrimary,
    marginTop: 0,
    marginLeft: 30,
    margin: 7,
  },
  box: {
    padding: 10,
    marginRight: 10,
    borderRadius: 10,
    width: '25%',
    height: '48%',
    margin: 10,
    backgroundColor: COLORS.cyan
  },
  boxText: {
    fontSize: 10,
    color: COLORS.textPrimary,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusSign: {
    fontSize: 24,
    color: COLORS.textPrimary,
  },
});

export default TrendingPosts;
