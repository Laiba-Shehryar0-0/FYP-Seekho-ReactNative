import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase';
import SimpleHeader from '../../components/SimpleHeader';
import Card from '../../components/DiscussionForum/Card';
import { COLORS } from '../../theme/colors';

const ExploreForums = () => {
  const [forumData, setForumData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRefreshing(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'threadData'));
      const data = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
      setForumData(data);
    } catch (error) {
      console.error('Error fetching forum data:', error);
    }
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <SimpleHeader headerText="Trending Posts" />
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={fetchData}
          />
        }
      >
        {forumData.map((item, index) => (
          <Card
            key={index}
            title={item.title}
            text1={item.content}
            text2={`#${item.hashtags}`}
            threadId={item.id}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollViewContent: {
    paddingBottom: 100,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default ExploreForums;
