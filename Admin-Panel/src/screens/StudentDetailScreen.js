import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  Pressable, Modal, TextInput, Alert, ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { deleteStudent } from '../api/firebaseService';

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

const typeColors = { Quiz: '#4E8D9C', Groups: '#10b981', Flagged: '#ef4444', '3DModel': '#4E8D9C', Community: '#f59e0b' };

const InfoRow = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <Feather name={icon} size={16} color={COLORS.textGray} />
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const StatBubble = ({ label, value, color }) => (
  <View style={[styles.statBubble, { borderColor: color + '40' }]}>
    <Text style={[styles.statBubbleValue, { color }]}>{value}</Text>
    <Text style={styles.statBubbleLabel}>{label}</Text>
  </View>
);

const StudentDetailScreen = ({ navigation, route }) => {
  const { student } = route.params;
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteInput, setDeleteInput] = useState('');
  const [deleting, setDeleting] = useState(false);

  const statusStyle = STATUS_COLORS[student.status] || STATUS_COLORS.Active;

  const handleDelete = async () => {
    if (deleteInput !== 'DELETE') { Alert.alert('Error', 'Type DELETE to confirm'); return; }
    setDeleting(true);
    try {
      await deleteStudent(student);
      setDeleting(false);
      setDeleteModalVisible(false);
      Alert.alert('Account Deleted', `${student.name}'s account has been permanently deleted.`,
        [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) {
      setDeleting(false);
      Alert.alert('Error', 'Failed to delete account. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7, transform: [{ scale: 0.9 }] }]}
          onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={COLORS.textDark} />
        </Pressable>
        <Text style={styles.headerTitle}>Student Detail</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Profile */}
        <View style={styles.profileCard}>
          <View style={[styles.bigAvatar, { backgroundColor: student.avatarColor }]}>
            <Text style={styles.bigAvatarText}>{student.initials}</Text>
          </View>
          <Text style={styles.studentName}>{student.name}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{student.status}</Text>
          </View>
          <Text style={styles.memberSince}>Member since {student.memberSince}</Text>
        </View>

        {/* Account Info */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          <InfoRow icon="mail"        label="Email address"      value={student.email} />
          <View style={styles.divider} />
          <InfoRow icon="clock"       label="Last login"         value={student.lastLogin} />
          <View style={styles.divider} />
          <InfoRow icon="book-open"   label="Total quizzes"      value={student.quizzesTaken.toString()} />
          <View style={styles.divider} />
          <InfoRow icon="bar-chart-2" label="Average quiz score" value={`${student.avgScore}%`} />
          <View style={styles.divider} />
          <InfoRow icon="users"       label="Groups joined"      value={student.groupsJoined.toString()} />
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatBubble label="Quizzes"   value={student.quizzesTaken}       color={COLORS.primary} />
          <StatBubble label="Avg Score" value={`${student.avgScore}%`}     color={COLORS.success} />
          <StatBubble label="Groups"    value={student.groupsJoined}       color={COLORS.primary} />
        </View>

        {/* Recent Activity */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {student.recentActivity?.length > 0 ? student.recentActivity.map((item, index) => (
            <View key={item.id}>
              <View style={styles.activityItem}>
                <View style={[styles.activityAvatar, { backgroundColor: item.avatarColor }]}>
                  <Text style={styles.activityAvatarText}>{item.initials}</Text>
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityAction}>{item.action}</Text>
                  {item.score && <Text style={[styles.activityScore, { color: typeColors[item.type] || COLORS.primary }]}>{item.score}</Text>}
                </View>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
              {index < student.recentActivity.length - 1 && <View style={styles.divider} />}
            </View>
          )) : <Text style={styles.noActivity}>No recent activity</Text>}
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerZone}>
          <Text style={styles.dangerLabel}>Permanent actions cannot be undone</Text>
          <Pressable
            style={({ pressed }) => [styles.deleteBtn, pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] }]}
            onPress={() => setDeleteModalVisible(true)}>
            <Feather name="trash-2" size={18} color="#fff" />
            <Text style={styles.deleteBtnText}>Delete Account</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Delete Modal */}
      <Modal visible={deleteModalVisible} transparent animationType="fade" onRequestClose={() => setDeleteModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconRow}>
              <View style={styles.modalIconCircle}>
                <Feather name="alert-triangle" size={28} color={COLORS.danger} />
              </View>
            </View>
            <Text style={styles.modalTitle}>Delete Account</Text>
            <Text style={styles.modalBody}>
              This will permanently remove <Text style={{ fontWeight: 'bold' }}>{student.name}</Text> and all
              associated data including quizzes, posts and activity. This cannot be undone.
            </Text>
            <Text style={styles.modalHint}>Type DELETE to confirm</Text>
            <TextInput
              style={[styles.deleteInput, deleteInput === 'DELETE' && styles.deleteInputValid]}
              placeholder="DELETE"
              placeholderTextColor="#94a3b8"
              value={deleteInput}
              onChangeText={setDeleteInput}
              autoCapitalize="characters"
            />
            <View style={styles.modalBtns}>
              <Pressable
                style={({ pressed }) => [styles.cancelBtn, pressed && { opacity: 0.7, transform: [{ scale: 0.96 }] }]}
                onPress={() => { setDeleteModalVisible(false); setDeleteInput(''); }}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.confirmDeleteBtn,
                  deleteInput !== 'DELETE' && styles.confirmDeleteBtnDisabled,
                  pressed && deleteInput === 'DELETE' && { opacity: 0.8, transform: [{ scale: 0.97 }] },
                ]}
                onPress={handleDelete}
                disabled={deleteInput !== 'DELETE' || deleting}>
                {deleting
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <Text style={styles.confirmDeleteBtnText}>Confirm Delete</Text>}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default StudentDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  backBtn: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: COLORS.textDark },
  scrollContent: { paddingBottom: 32 },
  profileCard: { backgroundColor: COLORS.white, alignItems: 'center', paddingVertical: 28, marginBottom: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  bigAvatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  bigAvatarText: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  studentName: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 8 },
  statusBadge: { paddingHorizontal: 14, paddingVertical: 4, borderRadius: 14, marginBottom: 8 },
  statusText: { fontSize: 13, fontWeight: '700' },
  memberSince: { fontSize: 13, color: COLORS.textGray },
  sectionCard: {
    backgroundColor: COLORS.white, marginHorizontal: 16, marginBottom: 12,
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark, paddingVertical: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 },
  infoLabel: { flex: 1, fontSize: 13, color: COLORS.textGray },
  infoValue: { fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  divider: { height: 1, backgroundColor: COLORS.border },
  statsRow: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 12, gap: 12 },
  statBubble: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: 14, padding: 16, alignItems: 'center', borderWidth: 1.5,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  statBubbleValue: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  statBubbleLabel: { fontSize: 11, color: COLORS.textGray, fontWeight: '500' },
  activityItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  activityAvatar: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  activityAvatarText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  activityContent: { flex: 1 },
  activityAction: { fontSize: 13, color: COLORS.textDark },
  activityScore: { fontSize: 12, fontWeight: 'bold', marginTop: 2 },
  activityTime: { fontSize: 11, color: COLORS.textGray },
  noActivity: { textAlign: 'center', color: COLORS.textGray, fontSize: 13, paddingVertical: 16 },
  dangerZone: {
    marginHorizontal: 16, marginBottom: 12, backgroundColor: COLORS.white,
    borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#fecaca',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  dangerLabel: { fontSize: 12, color: COLORS.textGray, marginBottom: 12, fontStyle: 'italic' },
  deleteBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.danger, borderRadius: 10, paddingVertical: 14, gap: 8,
    shadowColor: COLORS.danger, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 3,
  },
  deleteBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  modalCard: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 24, width: '100%',
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10,
  },
  modalIconRow: { alignItems: 'center', marginBottom: 16 },
  modalIconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#fee2e2', justifyContent: 'center', alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textDark, textAlign: 'center', marginBottom: 10 },
  modalBody: { fontSize: 13, color: COLORS.textGray, textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  modalHint: { fontSize: 13, fontWeight: '600', color: COLORS.textDark, marginBottom: 8 },
  deleteInput: { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 14, height: 46, fontSize: 15, color: COLORS.textDark, letterSpacing: 2, marginBottom: 20 },
  deleteInputValid: { borderColor: COLORS.danger },
  modalBtns: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, height: 46, justifyContent: 'center', alignItems: 'center', borderRadius: 10, borderWidth: 1.5, borderColor: COLORS.border },
  cancelBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.textGray },
  confirmDeleteBtn: { flex: 1, height: 46, justifyContent: 'center', alignItems: 'center', borderRadius: 10, backgroundColor: COLORS.danger },
  confirmDeleteBtnDisabled: { opacity: 0.4 },
  confirmDeleteBtnText: { fontSize: 14, fontWeight: 'bold', color: '#fff' },
});
