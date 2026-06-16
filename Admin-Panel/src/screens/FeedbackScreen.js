import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { fetchFeedbackData } from '../api/firebaseService';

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
  star: '#f59e0b',
};

const StarRow = ({ rating, size = 16 }) => (
  <View style={{ flexDirection: 'row', gap: 2 }}>
    {[1, 2, 3, 4, 5].map(i => (
      <Feather
        key={i}
        name="star"
        size={size}
        color={i <= rating ? COLORS.star : COLORS.border}
      />
    ))}
  </View>
);

const RatingBar = ({ label, percent, color }) => (
  <View style={styles.ratingBarRow}>
    <Text style={styles.ratingBarLabel}>{label}</Text>
    <View style={styles.ratingBarTrack}>
      <View style={[styles.ratingBarFill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
    <Text style={[styles.ratingBarPercent, { color }]}>{percent}%</Text>
  </View>
);

const ReviewCard = ({ review }) => {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSendReply = () => {
    if (!replyText.trim()) {
      Alert.alert('Error', 'Reply cannot be empty');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setReplySent(true);
      setShowReply(false);
      Alert.alert('Reply Sent', 'Your reply has been sent to the student.');
    }, 1000);
  };

  return (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={[styles.reviewAvatar, { backgroundColor: review.avatarColor }]}>
          <Text style={styles.reviewAvatarText}>{review.initials}</Text>
        </View>
        <View style={styles.reviewMeta}>
          <Text style={styles.reviewName}>{review.name}</Text>
          <Text style={styles.reviewTime}>{review.time}</Text>
        </View>
        <StarRow rating={review.rating} size={14} />
      </View>
      <Text style={styles.reviewText}>{review.text}</Text>

      {replySent ? (
        <View style={styles.replySentBadge}>
          <Feather name="check-circle" size={14} color={COLORS.success} />
          <Text style={styles.replySentText}>Reply sent</Text>
        </View>
      ) : showReply ? (
        <View style={styles.replyInput}>
          <TextInput
            style={styles.replyTextInput}
            placeholder="Write your reply..."
            placeholderTextColor="#94a3b8"
            value={replyText}
            onChangeText={setReplyText}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
          <View style={styles.replyActions}>
            <Pressable
              style={({ pressed }) => [styles.replyCancel, pressed && { opacity: 0.7, transform: [{ scale: 0.96 }] }]}
              onPress={() => setShowReply(false)}>
              <Text style={styles.replyCancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.replySendBtn, pressed && !sending && { opacity: 0.8, transform: [{ scale: 0.96 }] }]}
              onPress={handleSendReply}
              disabled={sending}>
              {sending ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Feather name="send" size={14} color="#fff" />
                  <Text style={styles.replySendText}>Send</Text>
                </>
              )}
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable
          style={({ pressed }) => [styles.replyBtn, pressed && { opacity: 0.7, transform: [{ scale: 0.96 }] }]}
          onPress={() => setShowReply(true)}>
          <Feather name="corner-up-left" size={14} color={COLORS.primary} />
          <Text style={styles.replyBtnText}>Reply</Text>
        </Pressable>
      )}
    </View>
  );
};

const FeedbackScreen = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    fetchFeedbackData()
      .then(result => { setData(result); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Feedback</Text>
        </View>
        <View style={styles.loadingContainer}>
          <Feather name="message-square" size={48} color={COLORS.border} />
          <Text style={{ color: COLORS.textGray, marginTop: 12, fontSize: 15 }}>
            No feedback available yet
          </Text>
        </View>
      </View>
    );
  }

  const filteredReviews =
    activeFilter === 'All' ? data.reviews
    : activeFilter === '5 stars' ? data.reviews.filter(r => r.rating === 5)
    : activeFilter === '4 stars' ? data.reviews.filter(r => r.rating === 4)
    : data.reviews.filter(r => r.rating < 3);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feedback</Text>
      </View>

      <FlatList
        data={filteredReviews}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* Rating Overview */}
            <View style={styles.overviewCard}>
              <View style={styles.overviewLeft}>
                <Text style={styles.overallScore}>{data.overallRating}</Text>
                <StarRow rating={Math.round(data.overallRating)} size={20} />
                <Text style={styles.reviewCount}>out of 5  ·  {data.totalReviews} reviews</Text>
              </View>
              <View style={styles.overviewRight}>
                <RatingBar label="5 star" percent={data.fiveStar} color={COLORS.success} />
                <RatingBar label="4 star" percent={data.fourStar} color={COLORS.warning} />
                <RatingBar label="Below 3" percent={data.belowThree} color={COLORS.danger} />
              </View>
            </View>

            {/* Highlight Cards */}
            <View style={styles.highlightRow}>
              <View style={[styles.highlightCard, { borderColor: COLORS.success + '40' }]}>
                <Text style={[styles.highlightPercent, { color: COLORS.success }]}>{data.fiveStar}%</Text>
                <Text style={styles.highlightLabel}>5 star reviews</Text>
                <Text style={[styles.highlightChange, { color: COLORS.success }]}>+6% this month</Text>
              </View>
              <View style={[styles.highlightCard, { borderColor: COLORS.warning + '40' }]}>
                <Text style={[styles.highlightPercent, { color: COLORS.warning }]}>{data.fourStar}%</Text>
                <Text style={styles.highlightLabel}>4 star reviews</Text>
                <Text style={styles.highlightChange}>stable</Text>
              </View>
              <View style={[styles.highlightCard, { borderColor: COLORS.danger + '40' }]}>
                <Text style={[styles.highlightPercent, { color: COLORS.danger }]}>{data.belowThree}%</Text>
                <Text style={styles.highlightLabel}>Below 3 stars</Text>
                <Text style={[styles.highlightChange, { color: COLORS.danger }]}>needs attention</Text>
              </View>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterRow}>
              {['All', '5 stars', '4 stars', 'Below 3'].map(tab => (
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

            <Text style={styles.studentReviewsTitle}>Student Reviews</Text>
          </>
        }
        renderItem={({ item }) => <ReviewCard review={item} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="message-square" size={40} color={COLORS.border} />
            <Text style={styles.emptyText}>No reviews for this filter</Text>
          </View>
        }
      />
    </View>
  );
};

export default FeedbackScreen;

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
  listContent: { padding: 16, paddingBottom: 32 },
  overviewCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  overviewLeft: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 16,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  overallScore: { fontSize: 44, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 6 },
  reviewCount: { fontSize: 11, color: COLORS.textGray, marginTop: 6 },
  overviewRight: { flex: 1, justifyContent: 'center', gap: 8 },
  ratingBarRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ratingBarLabel: { fontSize: 11, color: COLORS.textGray, width: 48, fontWeight: '500' },
  ratingBarTrack: { flex: 1, height: 8, backgroundColor: COLORS.border, borderRadius: 4, overflow: 'hidden' },
  ratingBarFill: { height: '100%', borderRadius: 4 },
  ratingBarPercent: { fontSize: 11, fontWeight: '700', width: 30, textAlign: 'right' },
  highlightRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  highlightCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  highlightPercent: { fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  highlightLabel: { fontSize: 10, color: COLORS.textGray, textAlign: 'center', marginBottom: 2 },
  highlightChange: { fontSize: 10, color: COLORS.textGray, fontWeight: '600' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  filterTabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterTabText: { fontSize: 12, fontWeight: '600', color: COLORS.textGray },
  filterTabTextActive: { color: '#fff' },
  studentReviewsTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 12 },
  reviewCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  reviewAvatar: {
    width: 40, height: 40, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center', marginRight: 10,
  },
  reviewAvatarText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  reviewMeta: { flex: 1 },
  reviewName: { fontSize: 14, fontWeight: '700', color: COLORS.textDark },
  reviewTime: { fontSize: 11, color: COLORS.textGray, marginTop: 1 },
  reviewText: { fontSize: 13, color: COLORS.textGray, lineHeight: 19, marginBottom: 12 },
  replyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.primary + '18',
    gap: 6,
  },
  replyBtnText: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  replyInput: { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 12 },
  replyTextInput: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    fontSize: 13,
    color: COLORS.textDark,
    minHeight: 72,
    backgroundColor: COLORS.background,
    marginBottom: 10,
  },
  replyActions: { flexDirection: 'row', gap: 8, justifyContent: 'flex-end' },
  replyCancel: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 8, borderWidth: 1, borderColor: COLORS.border,
  },
  replyCancelText: { fontSize: 13, color: COLORS.textGray, fontWeight: '500' },
  replySendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    gap: 6,
    minWidth: 70,
    justifyContent: 'center',
  },
  replySendText: { fontSize: 13, color: '#fff', fontWeight: '700' },
  replySentBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingTop: 4 },
  replySentText: { fontSize: 12, color: COLORS.success, fontWeight: '600' },
  emptyContainer: { alignItems: 'center', paddingTop: 40, gap: 8 },
  emptyText: { fontSize: 14, color: COLORS.textGray },
});
