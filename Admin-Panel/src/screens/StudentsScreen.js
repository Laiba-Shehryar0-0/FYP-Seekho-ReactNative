import React, { useState, useEffect, useMemo } from 'react';
import {
  View, Text, FlatList, TextInput,
  Pressable, StyleSheet, ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { fetchStudents } from '../api/firebaseService';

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

const STATUS_COLORS = {
  Active:   { bg: '#dcfce7', text: '#166534' },
  Inactive: { bg: '#fee2e2', text: '#991b1b' },
  Flagged:  { bg: '#fef3c7', text: '#92400e' },
};

const FILTER_TABS = ['All', 'Active', 'Inactive', 'Flagged'];

const StudentCard = ({ item, onPress }) => {
  const statusStyle = STATUS_COLORS[item.status] || STATUS_COLORS.Active;
  return (
    <Pressable
      style={({ pressed }) => [styles.studentCard, pressed && { opacity: 0.75, transform: [{ scale: 0.98 }] }]}
      onPress={() => onPress(item)}>
      <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
        <Text style={styles.avatarText}>{item.initials}</Text>
      </View>
      <View style={styles.studentInfo}>
        <Text style={styles.studentName}>{item.name}</Text>
        <Text style={styles.studentEmail}>{item.email}</Text>
      </View>
      <View style={styles.cardRight}>
        <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
          <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.status}</Text>
        </View>
        <Feather name="chevron-right" size={16} color={COLORS.textGray} style={{ marginTop: 6 }} />
      </View>
    </Pressable>
  );
};

const StudentsScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [students, setStudents] = useState([]);

  const loadStudents = () => {
    setLoading(true);
    fetchStudents()
      .then(data => { setStudents(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadStudents);
    return unsubscribe;
  }, [navigation]);

  const filtered = useMemo(() => {
    let list = activeFilter !== 'All' ? students.filter(s => s.status === activeFilter) : students;
    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
    }
    return list;
  }, [students, activeFilter, searchText]);

  if (loading) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Students</Text>
        <Text style={styles.headerCount}>{students.length} registered</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchRow}>
          <Feather name="search" size={18} color={COLORS.textGray} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or email"
            placeholderTextColor="#94a3b8"
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
          />
          {searchText ? (
            <Pressable
              style={({ pressed }) => [pressed && { opacity: 0.6 }]}
              onPress={() => setSearchText('')}>
              <Feather name="x" size={18} color={COLORS.textGray} />
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {FILTER_TABS.map(tab => (
          <Pressable
            key={tab}
            style={({ pressed }) => [
              styles.filterTab,
              activeFilter === tab && styles.filterTabActive,
              pressed && { opacity: 0.75, transform: [{ scale: 0.95 }] },
            ]}
            onPress={() => setActiveFilter(tab)}>
            <Text style={[styles.filterTabText, activeFilter === tab && styles.filterTabTextActive]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <StudentCard item={item} onPress={s => navigation.navigate('StudentDetail', { student: s })} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="users" size={48} color={COLORS.border} />
            <Text style={styles.emptyTitle}>No students found</Text>
            <Text style={styles.emptyText}>Try adjusting your search or filter</Text>
          </View>
        }
        ListFooterComponent={
          filtered.length > 0
            ? <Text style={styles.listFooter}>Showing {filtered.length} of {students.length}</Text>
            : null
        }
      />
    </View>
  );
};

export default StudentsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark },
  headerCount: { fontSize: 13, color: COLORS.textGray },
  searchContainer: { padding: 16, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  searchRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.background, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: 10, paddingHorizontal: 12, height: 44,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textDark, paddingVertical: 0 },
  filterRow: {
    flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20,
    backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border,
  },
  filterTabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterTabText: { fontSize: 13, fontWeight: '600', color: COLORS.textGray },
  filterTabTextActive: { color: '#fff' },
  listContent: { padding: 16, paddingBottom: 24 },
  studentCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white,
    borderRadius: 14, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  avatar: { width: 46, height: 46, borderRadius: 23, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  studentInfo: { flex: 1 },
  studentName: { fontSize: 15, fontWeight: '600', color: COLORS.textDark, marginBottom: 3 },
  studentEmail: { fontSize: 12, color: COLORS.textGray },
  cardRight: { alignItems: 'flex-end' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: '700' },
  emptyContainer: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: COLORS.textDark, marginTop: 8 },
  emptyText: { fontSize: 13, color: COLORS.textGray },
  listFooter: { textAlign: 'center', fontSize: 12, color: COLORS.textGray, paddingVertical: 12 },
});
