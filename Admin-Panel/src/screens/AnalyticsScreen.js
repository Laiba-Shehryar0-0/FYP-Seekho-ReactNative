import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { fetchPerformanceData, fetchTrendingData } from '../api/firebaseService';

const COLORS = {
  primary: '#4E8D9C',
  primaryDark: '#3d7d8a',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  background: '#EEF2F5',
  white: '#ffffff',
  textDark: '#1e293b',
  textGray: '#64748b',
  border: '#e2e8f0',
};

const SubjectBar = ({ name, score, color }) => (
  <View style={styles.barRow}>
    <Text style={styles.barLabel}>{name}</Text>
    <View style={styles.barTrack}>
      <View style={[styles.barFill, { width: `${score}%`, backgroundColor: color }]} />
    </View>
    <Text style={[styles.barScore, { color }]}>{score}%</Text>
  </View>
);

const PostBar = ({ day, posts, maxPosts }) => {
  const barHeight = Math.max(((posts / maxPosts) * 120), 8);
  return (
    <View style={styles.postBarCol}>
      <Text style={styles.postBarValue}>{posts}</Text>
      <View style={styles.postBarTrack}>
        <View style={[styles.postBarFill, { height: barHeight }]} />
      </View>
      <Text style={styles.postBarDay}>{day}</Text>
    </View>
  );
};

const PerformanceTab = ({ data }) => (
  <ScrollView showsVerticalScrollIndicator={false}>
    {/* Big Score */}
    <View style={styles.bigScoreCard}>
      <Text style={styles.bigScoreValue}>{data.avgScore}%</Text>
      <Text style={styles.bigScoreLabel}>PLATFORM AVERAGE</Text>
      <View style={[styles.changeBadge, { backgroundColor: '#fee2e2' }]}>
        <Feather name="trending-down" size={12} color={COLORS.danger} />
        <Text style={[styles.changeBadgeText, { color: COLORS.danger }]}>-3% vs last month</Text>
      </View>
    </View>

    {/* 3 Stat Cards */}
    <View style={styles.statsTriple}>
      <View style={styles.tripleCard}>
        <Text style={styles.tripleValue}>{data.quizzesTaken.toLocaleString()}</Text>
        <Text style={styles.tripleLabel}>Quizzes Taken</Text>
        <Text style={[styles.tripleSub, { color: COLORS.success }]}>{data.quizzesTakenChange}</Text>
      </View>
      <View style={styles.tripleCard}>
        <Text style={[styles.tripleValue, { color: COLORS.danger }]}>{data.struggling}</Text>
        <Text style={styles.tripleLabel}>Struggling</Text>
        <Text style={[styles.tripleSub, { color: COLORS.danger }]}>needs attention</Text>
      </View>
      <View style={styles.tripleCard}>
        <Text style={[styles.tripleValue, { color: COLORS.success }]}>{data.passRate}%</Text>
        <Text style={styles.tripleLabel}>Pass Rate</Text>
        <Text style={[styles.tripleSub, { color: COLORS.textGray }]}>holding steady</Text>
      </View>
    </View>

    {/* Score by Subject */}
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Score by Subject</Text>
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
          <Text style={styles.legendText}>Above 80%</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.primary }]} />
          <Text style={styles.legendText}>60 to 79%</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.danger }]} />
          <Text style={styles.legendText}>Below 60%</Text>
        </View>
      </View>
      {data.subjects.map(sub => (
        <SubjectBar key={sub.name} name={sub.name} score={sub.score} color={sub.color} />
      ))}
    </View>

    {/* Hardest Topics */}
    <View style={styles.sectionCard}>
      <View style={styles.hardestHeader}>
        <Feather name="alert-circle" size={16} color={COLORS.danger} />
        <Text style={styles.sectionTitle}>Hardest Topics</Text>
      </View>
      {data.hardestTopics.map((item, index) => (
        <View key={index} style={styles.hardestRow}>
          <View style={[styles.hardestRank, { backgroundColor: COLORS.danger + '18' }]}>
            <Text style={[styles.hardestRankText, { color: COLORS.danger }]}>{index + 1}</Text>
          </View>
          <Text style={styles.hardestTopic}>{item.topic}</Text>
          <Text style={[styles.hardestAvg, { color: COLORS.danger }]}>{item.avg}% avg</Text>
        </View>
      ))}
    </View>
  </ScrollView>
);

const TrendingTab = ({ data }) => {
  const maxPosts = Math.max(...data.postsPerDay.map(d => d.posts));
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Total Posts Banner */}
      <View style={styles.trendingBanner}>
        <View>
          <Text style={styles.bannerValue}>{data.totalPosts.toLocaleString()}</Text>
          <Text style={styles.bannerLabel}>Total Posts This Week</Text>
        </View>
        <View style={styles.bannerIconCircle}>
          <Feather name="trending-up" size={22} color={COLORS.success} />
        </View>
      </View>

      {/* Posts Per Day Chart */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Posts This Week</Text>
        <View style={styles.postBarsContainer}>
          {data.postsPerDay.map(item => (
            <PostBar key={item.day} day={item.day} posts={item.posts} maxPosts={maxPosts} />
          ))}
        </View>
      </View>

      {/* Most Discussed Topics */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Most Discussed Topics</Text>
        {data.topics.map(item => (
          <View key={item.rank} style={styles.topicRow}>
            <View style={[
              styles.topicRank,
              item.rank <= 3 && { backgroundColor: COLORS.primary + '20' },
            ]}>
              <Text style={[
                styles.topicRankText,
                item.rank <= 3 && { color: COLORS.primary, fontWeight: 'bold' },
              ]}>
                {item.rank}
              </Text>
            </View>
            <Text style={styles.topicName} numberOfLines={1}>{item.topic}</Text>
            <View style={styles.topicPostsRow}>
              <Text style={styles.topicPosts}>{item.posts}</Text>
              <Text style={styles.topicPostsLabel}> posts</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const AnalyticsScreen = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Performance');
  const [performanceData, setPerformanceData] = useState(null);
  const [trendingData, setTrendingData] = useState(null);

  useEffect(() => {
    Promise.all([fetchPerformanceData(), fetchTrendingData()])
      .then(([perf, trend]) => {
        setPerformanceData(perf);
        setTrendingData(trend);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
      </View>

      {/* Tab Switcher */}
      <View style={styles.tabSwitcher}>
        {['Performance', 'Trending'].map(tab => (
          <Pressable
            key={tab}
            style={({ pressed }) => [
              styles.switchTab,
              activeTab === tab && styles.switchTabActive,
              pressed && { opacity: 0.75, transform: [{ scale: 0.97 }] },
            ]}
            onPress={() => setActiveTab(tab)}>
            <Text style={[styles.switchTabText, activeTab === tab && styles.switchTabTextActive]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.tabContent}>
        {activeTab === 'Performance'
          ? performanceData ? <PerformanceTab data={performanceData} /> : null
          : trendingData ? <TrendingTab data={trendingData} /> : null}
      </View>
    </View>
  );
};

export default AnalyticsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark },
  tabSwitcher: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    padding: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  switchTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  switchTabActive: { backgroundColor: COLORS.primary },
  switchTabText: { fontSize: 14, fontWeight: '600', color: COLORS.textGray },
  switchTabTextActive: { color: '#fff' },
  tabContent: { flex: 1, padding: 16 },
  bigScoreCard: {
    backgroundColor: '#6BAAB8',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 12,
  },
  bigScoreValue: { fontSize: 56, fontWeight: 'bold', color: '#fff' },
  bigScoreLabel: { fontSize: 12, color: 'rgba(255,255,255,0.8)', letterSpacing: 1, marginBottom: 12 },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  changeBadgeText: { fontSize: 12, fontWeight: '600' },
  statsTriple: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  tripleCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  tripleValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark },
  tripleLabel: { fontSize: 11, color: COLORS.textGray, marginTop: 2, textAlign: 'center' },
  tripleSub: { fontSize: 10, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 12 },
  legendRow: { flexDirection: 'row', gap: 16, marginBottom: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, color: COLORS.textGray },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  barLabel: { width: 70, fontSize: 12, color: COLORS.textGray, fontWeight: '500' },
  barTrack: { flex: 1, height: 8, backgroundColor: COLORS.border, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  barScore: { width: 36, fontSize: 12, fontWeight: '700', textAlign: 'right' },
  hardestHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  hardestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  hardestRank: {
    width: 28, height: 28, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  hardestRankText: { fontSize: 12, fontWeight: '700', color: COLORS.textGray },
  hardestTopic: { flex: 1, fontSize: 13, color: COLORS.textDark, fontWeight: '500' },
  hardestAvg: { fontSize: 12, fontWeight: '700' },
  trendingBanner: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bannerValue: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  bannerLabel: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  bannerIconCircle: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  postBarsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 160,
    paddingTop: 16,
  },
  postBarCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  postBarValue: { fontSize: 10, color: COLORS.textGray, marginBottom: 4 },
  postBarTrack: { width: 28, justifyContent: 'flex-end', alignItems: 'center' },
  postBarFill: { width: 22, backgroundColor: COLORS.primary, borderRadius: 4, minHeight: 8 },
  postBarDay: { fontSize: 10, color: COLORS.textGray, marginTop: 6, fontWeight: '600' },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  topicRank: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: COLORS.background,
    justifyContent: 'center', alignItems: 'center',
  },
  topicRankText: { fontSize: 13, fontWeight: '600', color: COLORS.textGray },
  topicName: { flex: 1, fontSize: 13, color: COLORS.textDark, fontWeight: '500' },
  topicPostsRow: { flexDirection: 'row', alignItems: 'center' },
  topicPosts: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  topicPostsLabel: { fontSize: 11, color: COLORS.textGray },
});
