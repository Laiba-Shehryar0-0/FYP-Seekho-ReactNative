import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
  Image,
  Animated,
  Easing,
} from 'react-native';
import SimpleHeader from '../../components/SimpleHeader';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import img1 from '../../assets/images/image1.png';
import img2 from '../../assets/images/image2.png';
import { COLORS } from '../../theme/colors';

const QuizHome = ({navigation}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const {width} = Dimensions.get('window');
  const [bounceValue] = useState(new Animated.Value(0));

  const startBounceAnimation = () => {
    Animated.sequence([
      Animated.timing(bounceValue, {
        toValue: 1,
        duration: 600,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(bounceValue, {
        toValue: 0,
        duration: 600,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  };

  const interpolateBounce = bounceValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -30, 0], // Adjust the value for the desired bounce height
  });

  const animatedStyle = {
    transform: [{translateY: interpolateBounce}],
  };

  const carouselItems = [
    {
      title : " ",
      subtitle : " ",
      image: img1,
    },
    {
      title : " ",
      subtitle : " ",
      image: img2,
    },
    {
      title : " ",
      subtitle : " ",
      image: img1,
    },
  ];

  const renderItem = ({item}) => {
    return (
      <View style={styles.carouselItem}>
        <Image source={item.image} style={styles.carouselImage} />
        <View style={styles.textContainer}>
          <Text style={styles.carouselTitle}>{item.title}</Text>
          <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
        </View>
      </View>
    );
  };

  return (
    <>
      <SimpleHeader headerText="Assessments" />
      <View style={styles.carouselContainer}>
        <Carousel
          data={carouselItems}
          renderItem={renderItem}
          sliderWidth={width}
          itemWidth={width}
          layout={'default'}
          loop={true}
          onSnapToItem={(index) => setActiveSlide(index)}
        />
        <Pagination
          dotsLength={carouselItems.length}
          activeDotIndex={activeSlide}
          containerStyle={styles.paginationContainer}
          dotStyle={styles.dot}
          inactiveDotStyle={styles.inactiveDot}
          inactiveDotOpacity={0.4}
          inactiveDotScale={0.6}
        />
      </View>
      <View style={styles.container}>
        <View style={styles.textContainer}></View>
        <Text style={styles.text}>TEST YOURSELF !</Text>
        <Text style={styles.text1}>
          Test yourself by attempting our assessments prepared by experienced tutors!
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('SelectTopics')}
        >
          <Text style={styles.buttonText}>Select Quiz Topics</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button1}
          onPress={() => {
            const topics = [
              'array', 'string', 'linked-list', 'stack', 'queue', 'tree',
              'heap', 'hashing', 'graph', 'matrix', 'backtracking', 'dynamic-programming',
            ];
            const randomTopic = topics[Math.floor(Math.random() * topics.length)];
            navigation.navigate('DifficultyLevelsScreen', { selectedTopic: randomTopic });
          }}
        >
          <Text style={styles.buttonText}>Generate Random Quiz Questions</Text>
        </TouchableOpacity>
      </View>
        <TouchableOpacity
        style={[styles.addButton, animatedStyle]}
        onPress={() => navigation.navigate('AiChat')}>
        <Image
          source={require('../../assets/images/chatbot.png')}
          style={styles.image}
        />
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  image: {
    width: 40,
    height: 40,
  },
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 20,
    width: 60,
    height: 60,
    backgroundColor: COLORS.accentDark,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 80,
  },
  carouselItem: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselImage: {
    width: '90%',
    height: 160,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  textContainer: {
    position: 'absolute',
    bottom: 10,
    left: 10,
  },
  carouselTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  carouselSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  paginationContainer: {
    marginTop: -20, // Adjusted the position of the pagination dots
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 8,
    backgroundColor: COLORS.primary,
  },
  inactiveDot: {
    backgroundColor: COLORS.textLight,
  },
  container: {
    width: '95%',
    backgroundColor: COLORS.background,
    borderRadius: 25,
    margin: 10,
    marginTop: 30,
    padding: 20,
    paddingBottom: 10,
    justifyContent: 'space-evenly',
  },
  text: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  text1: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 20,
    
  },
  button: {
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    marginBottom: 10,
  },
  button1: {
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    marginTop: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});


export default QuizHome;
