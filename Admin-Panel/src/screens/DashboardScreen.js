import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  Pressable, ActivityIndicator, RefreshControl, Alert,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchDashboardStats, fetchRecentActivities } from '../api/firebaseService';

const COLORS = {
  primary: '#4E8D9C',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  background: '#EEF2F5',
  white: '#ffffff',
  textDark: '#1e293b',
  textGray: '#64748b',
  border: '#e2e8f0',
};

const getGreeting = () => 'Hello';

const typeColors = { Quiz: '#4E8D9C', Groups: '#10b981', Flagged: '#ef4444', '3DModel': '#4E8D9C', Community: '#f59e0b' };
const typeLabels = { Quiz: 'Quiz', Groups: 'Groups', Flagged: 'Flagged', '3DModel': '3D Model', Community: 'Community' };

const StatCard = ({ icon, label, value, sub, subColor, bgColor }) => (
  <Pressable
    style={({ pressed }) => [
      styles.statCard,
      { borderLeftColor: bgColor },
      pressed && { transform: [{ scale: 1.04 }], shadowOpacity: 0.14, elevation: 8 },
    ]}>
    <View style={[styles.statIconBox, { backgroundColor: bgColor + '20' }]}>
      <Feather name={icon} size={22} color={bgColor} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={[styles.statSub, { color: subColor || COLORS.textGray }]}>{sub}</Text>
  </Pressable>
);

const ActivityItem = ({ item }) => {
  const typeColor = typeColors[item.type] || COLORS.primary;
  const typeLabel = typeLabels[item.type] || item.type;
  return (
    <View style={styles.activityItem}>
      <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
        <Text style={styles.avatarText}>{item.initials}</Text>
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityName}>{item.name}</Text>
        <Text style={styles.activityAction} numberOfLines={1}>
          {item.action}
          {item.detail ? <Text style={styles.activityDetail}>  {item.detail}</Text> : null}
          {item.score ? <Text style={[styles.activityScore, { color: typeColor }]}>  {item.score}</Text> : null}
        </Text>
      </View>
      <View style={styles.activityRight}>
        <View style={[styles.typeBadge, { backgroundColor: typeColor + '18' }]}>
          <Text style={[styles.typeBadgeText, { color: typeColor }]}>{typeLabel}</Text>
        </View>
        <Text style={styles.activityTime}>{item.time}</Text>
      </View>
    </View>
  );
};

const DashboardScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('adminToken');
          navigation.getParent()?.replace('AdminLogin');
        },
      },
    ]);
  };

  const fetchData = () => {
    Promise.all([fetchDashboardStats(), fetchRecentActivities()])
      .then(([statsData, activitiesData]) => {
        setStats(statsData);
        setActivities(activitiesData);
        setLoading(false);
        setRefreshing(false);
      })
      .catch(() => { setLoading(false); setRefreshing(false); });
  };

  useEffect(() => { fetchData(); }, []);
  const onRefresh = () => { setRefreshing(true); fetchData(); };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()}, Admin.</Text>
          <Text style={styles.headerSub}>Here is what is happening today</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable
            style={({ pressed }) => [styles.refreshBtn, pressed && { opacity: 0.7, transform: [{ scale: 0.92 }] }]}
            onPress={onRefresh}>
            <Feather name="refresh-cw" size={18} color={COLORS.primary} />
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.refreshBtn, { backgroundColor: '#fee2e218' }, pressed && { opacity: 0.7, transform: [{ scale: 0.92 }] }]}
            onPress={handleLogout}>
            <Feather name="log-out" size={18} color={COLORS.danger} />
          </Pressable>
        </View>
      </View>

      {/* Stat Cards */}
      <View style={styles.statsGrid}>
        <StatCard icon="users"       label="Total Students"   value={stats.totalStudents.toLocaleString()} sub={stats.totalStudentsGrowth}  subColor={COLORS.success} bgColor={COLORS.primary} />
        <StatCard icon="activity"    label="Active Today"     value={stats.activeToday.toString()}         sub={stats.activeTodayGrowth}    subColor={COLORS.success} bgColor={COLORS.success} />
        <StatCard icon="bar-chart-2" label="Avg Quiz Score"   value={`${stats.avgQuizScore}%`}             sub={stats.avgQuizScoreChange}   subColor={COLORS.danger}  bgColor={COLORS.warning} />
        <StatCard icon="flag"        label="Flagged Accounts" value={stats.flaggedAccounts.toString()}     sub="Needs review"               subColor={COLORS.danger}  bgColor={COLORS.danger} />
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Pressable
            style={({ pressed }) => [pressed && { opacity: 0.6 }]}
            onPress={() => navigation.navigate('Activities')}>
            <Text style={styles.sectionLink}>View all</Text>
          </Pressable>
        </View>
        <View style={styles.activitiesCard}>
          {activities.map((item, index) => (
            <View key={item.id}>
              <ActivityItem item={item} />
              {index < activities.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 24 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  loadingText: { color: COLORS.textGray, fontSize: 14, marginTop: 8 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16,
    backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  greeting: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark },
  headerSub: { fontSize: 13, color: COLORS.textGray, marginTop: 2 },
  refreshBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: COLORS.primary + '18', justifyContent: 'center', alignItems: 'center',
  },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingTop: 16, gap: 12 },
  statCard: {
    width: '47%', backgroundColor: COLORS.white, borderRadius: 14, padding: 16, borderLeftWidth: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  statIconBox: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 2 },
  statLabel: { fontSize: 12, color: COLORS.textGray, marginBottom: 4 },
  statSub: { fontSize: 11, fontWeight: '600' },
  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark },
  sectionLink: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  activitiesCard: {
    backgroundColor: COLORS.white, borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  activityItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  activityContent: { flex: 1, marginRight: 8 },
  activityName: { fontSize: 13, fontWeight: '600', color: COLORS.textDark, marginBottom: 2 },
  activityAction: { fontSize: 12, color: COLORS.textGray },
  activityDetail: { fontSize: 12, color: COLORS.primary, fontStyle: 'italic' },
  activityScore: { fontSize: 12, fontWeight: 'bold' },
  activityRight: { alignItems: 'flex-end', gap: 4 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  typeBadgeText: { fontSize: 10, fontWeight: '700' },
  activityTime: { fontSize: 10, color: COLORS.textGray, marginTop: 4 },
  divider: { height: 1, backgroundColor: COLORS.border, marginHorizontal: 16 },
});
