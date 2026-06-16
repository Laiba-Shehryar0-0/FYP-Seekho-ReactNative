import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { fetchAllActivities } from '../api/firebaseService';

const COLORS = {
  primary: '#4E8D9C',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#0ea5e9',
  background: '#EEF2F5',
  white: '#ffffff',
  textDark: '#1e293b',
  textGray: '#64748b',
  border: '#e2e8f0',
};

const TYPE_CONFIG = {
  All:       { color: '#4E8D9C', icon: 'list' },
  Quiz:      { color: '#4E8D9C', icon: 'book-open' },
  Groups:    { color: '#10b981', icon: 'users' },
  Community: { color: '#0ea5e9', icon: 'message-circle' },
  Flagged:   { color: '#ef4444', icon: 'flag' },
};

const FILTER_TABS = ['All', 'Quiz', 'Groups', 'Community', 'Flagged'];

const TAB_LABELS = {
  All: 'All',
  Quiz: 'Quiz',
  Groups: 'Groups',
  Community: 'Community',
  Flagged: 'Flagged',
};

const ActivityItem = ({ item }) => {
  const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.All;

  return (
    <View style={styles.activityItem}>
      <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
        <Text style={styles.avatarText}>{item.initials}</Text>
      </View>
      <View style={styles.contentArea}>
        <Text style={styles.activityName}>{item.name}</Text>
        <Text style={styles.activityAction} numberOfLines={2}>
          {item.action}
          {item.score
            ? <Text style={[styles.scoreText, { color: config.color }]}>  {item.score}</Text>
            : null}
        </Text>
      </View>
      <View style={styles.rightSide}>
        <View style={[styles.typePill, { backgroundColor: config.color + '18' }]}>
          <Feather name={config.icon} size={10} color={config.color} />
          <Text style={[styles.typePillText, { color: config.color }]}>
            {TAB_LABELS[item.type] || item.type}
          </Text>
        </View>
        <Text style={styles.timeText}>{item.time}</Text>
      </View>
    </View>
  );
};

const ActivityLogsScreen = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activities, setActivities] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');

  const fetchData = () => {
    fetchAllActivities()
      .then(data => { setActivities(data); setLoading(false); setRefreshing(false); })
      .catch(() => { setLoading(false); setRefreshing(false); });
  };

  useEffect(() => { fetchData(); }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return activities;
    return activities.filter(a => a.type === activeFilter);
  }, [activities, activeFilter]);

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
        <Text style={styles.headerTitle}>Activity Logs</Text>
        <Pressable
          style={({ pressed }) => [styles.refreshBtn, pressed && { opacity: 0.7, transform: [{ scale: 0.9 }] }]}
          onPress={onRefresh}>
          <Feather name="refresh-cw" size={18} color={COLORS.primary} />
        </Pressable>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
          {FILTER_TABS.map(tab => {
            const config = TYPE_CONFIG[tab];
            const isActive = activeFilter === tab;
            return (
              <Pressable
                key={tab}
                style={({ pressed }) => [
                  styles.tab,
                  isActive && { backgroundColor: config.color, borderColor: config.color },
                  pressed && { opacity: 0.75, transform: [{ scale: 0.95 }] },
                ]}
                onPress={() => setActiveFilter(tab)}>
                <Feather name={config.icon} size={13} color={isActive ? '#fff' : config.color} />
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {TAB_LABELS[tab]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Count */}
      <View style={styles.countRow}>
        <Text style={styles.countText}>
          {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
        </Text>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ActivityItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="inbox" size={48} color={COLORS.border} />
            <Text style={styles.emptyTitle}>No activities found</Text>
            <Text style={styles.emptyText}>Try selecting a different filter</Text>
          </View>
        }
      />
    </View>
  );
};

export default ActivityLogsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  refreshBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary + '18',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsContainer: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tabsRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    gap: 5,
    marginRight: 8,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textGray,
  },
  tabTextActive: {
    color: '#fff',
  },
  countRow: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  countText: {
    fontSize: 12,
    color: COLORS.textGray,
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  contentArea: {
    flex: 1,
    marginRight: 8,
  },
  activityName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 3,
  },
  activityAction: {
    fontSize: 12,
    color: COLORS.textGray,
    lineHeight: 17,
  },
  scoreText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  rightSide: {
    alignItems: 'flex-end',
    gap: 6,
    flexShrink: 0,
  },
  typePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  typePillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  timeText: {
    fontSize: 10,
    color: COLORS.textGray,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textDark,
    marginTop: 8,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textGray,
  },
});
