import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image, Animated, Easing,
} from 'react-native';
import {collection, getDocs} from 'firebase/firestore';
import {db} from '../../../firebase';
import Card from '../../components/DiscussionForum/Card';
import SimpleHeader from '../../components/SimpleHeader';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import img1 from '../../assets/images/img1.png';
import img2 from '../../assets/images/img2.png';
import { COLORS } from '../../theme/colors';

const {width} = Dimensions.get('window');

const DiscussionHome = ({navigation}) => {
  const [forumData, setForumData] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'threadData'));
        const data = querySnapshot.docs.map(doc => ({ ...doc.data(), threadId: doc.id }));
        setForumData(data);
      } catch (error) {
        console.error('Error fetching forum data:', error);
      }
    };
    fetchData();
  }, []);

  const carouselItems = [
    {
      title: 'Discuss with People Over The World',
      subtitle: 'Connect, Learn and Grow',
      image: img1,
    },
    {
      title: 'Study Buddy',
      subtitle: 'Make Friends to Study With.',
      image: img2,
    },
    {
      title: 'Discuss with People Over The World',
      subtitle: 'Connect, Learn and Grow',
      image: img1,
    },
  ];

  const renderItem = ({item, index}) => {
    return (
      <View style={styles.carouselItem}>
        <View style={styles.textContainer}>
          <Text style={styles.carouselTitle}>{item.title}</Text>
          <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
        </View>
        <Image source={item.image} style={styles.carouselImage} />
      </View>
    );
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return (
    <View style={styles.container}>
      <SimpleHeader headerText="Online Community" />
      <View style={styles.contain}>
        <Carousel
          data={carouselItems}
          renderItem={renderItem}
          sliderWidth={width}
          itemWidth={width}
          layout={'default'}
          loop={true}
          onSnapToItem={index => setActiveSlide(index)}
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
      <View style={styles.container2}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}>
          {['Dynamic Programming', 'Hashing', 'Algorithms', 'Trees', 'Graphs','Optimization'].map(category => (
            <TouchableOpacity
              key={category}
              style={[styles.box, selectedCategory === category ? styles.selectedCategory : {}]}
              onPress={() => handleCategorySelect(category)}>
              <Text style={styles.boxText}>{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View style={{flexDirection:'row', justifyContent:'space-between'}}>
          <Text style={{fontSize:18, color:COLORS.textPrimary, fontWeight:'bold', marginLeft:10, marginTop:10, marginBottom:5}}>
            Trending Posts
          </Text>
          <Text onPress={() => navigation.navigate('ExploreForums')} style={{fontSize:14, color:COLORS.textPrimary, fontWeight:'300', marginRight:10, marginTop:10, marginBottom:5}}>
            See All
          </Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {forumData.filter(item => selectedCategory === '' || (item.hashtags && item.hashtags.includes(selectedCategory))).map((item, index) => (
          <Card
            key={index}
            title={item.title}
            buttonText1="Button 1"
            buttonText2="Button 2"
            text1={item.content}
            text2={item.hashtags ? `#${item.hashtags}` : ''}
            threadId={item.threadId}
            authorEmail={item.email}
            onDelete={() => setForumData(prev => prev.filter((_, i) => i !== index))}
          />
        ))}
      </ScrollView>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('ForumScreen')}>
        <Text style={styles.plusSign}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollViewContent: {
    paddingBottom: 160,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  paginationContainer: {
    width: '3%',
    height: '5%',
    borderRadius: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  inactiveDot: {
    backgroundColor: COLORS.textLight,
  },
  contain: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    height: '28%',
    width: '100%',
    alignSelf: 'center',
    marginLeft: 5,
    borderRadius: 20,
  },
  carouselItem: {
    flexDirection: 'row',
    width: '95%',
    height: '100%',
    backgroundColor: COLORS.background,
    borderRadius: 30,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 5,
    marginTop: 30,
    paddingHorizontal: 10,
  },
  carouselImage: {
    width: 130,
    height: 120,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  carouselTitle: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
    marginTop: -10,
  },
  carouselSubtitle: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  container2: {
    width: '100%',
    height: '9%', 
    alignItems: 'center',
    justifyContent: 'flex-start',
    justifyContent: 'center',
    marginLeft:10, 
    marginTop:10,
  },
  box: {
    padding: 5,
    marginRight: 10,
    borderRadius: 10,
    height: '48%',
    backgroundColor: COLORS.primary,
    paddingHorizontal:15,
  },
  boxText: {
    fontWeight:'500',
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
  },
  plusSign: {
    fontSize: 39,
    color: COLORS.textPrimary,
  },
  selectedCategory: {
    backgroundColor: COLORS.borderMedium,
    borderColor: COLORS.textPrimary,
    borderWidth: 1,
    color: COLORS.textPrimary,
  },
});

export default DiscussionHome;
