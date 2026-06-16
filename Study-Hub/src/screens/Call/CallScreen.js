import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, StatusBar, Platform, PermissionsAndroid,
} from 'react-native';
import {
  RTCPeerConnection, RTCSessionDescription, RTCIceCandidate,
  mediaDevices, RTCView,
} from 'react-native-webrtc';
import {
  doc, collection, addDoc, onSnapshot,
  setDoc, getDoc, updateDoc, deleteDoc,
} from 'firebase/firestore';
import { db } from '../../../firebase';
import InCallManager from 'react-native-incall-manager';
import Feather from 'react-native-vector-icons/Feather';
import { COLORS } from '../../theme/colors';

const STUN_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

const CallScreen = ({ route, navigation }) => {
  const { roomName, displayName, isGroup } = route.params;
  const channelName = roomName.replace(/[^a-zA-Z0-9_]/g, '_').replace(/_{2,}/g, '_');

  const pc = useRef(null);
  const localStream = useRef(null);
  const unsubscribers = useRef([]);

  const [localStreamState, setLocalStreamState] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [joined, setJoined] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
    }
  };

  const joinCall = async () => {
    await requestPermissions();

    const stream = await mediaDevices.getUserMedia({
      audio: true,
      video: { facingMode: 'user', width: 640, height: 480 },
    });

    InCallManager.start({ media: 'video', auto: false, ringback: '' });
    InCallManager.setForceSpeakerphoneOn(true);
    InCallManager.setSpeakerphoneOn(true);
    localStream.current = stream;
    setLocalStreamState(stream);

    pc.current = new RTCPeerConnection(STUN_CONFIG);
    stream.getTracks().forEach(track => pc.current.addTrack(track, stream));

    pc.current.ontrack = (event) => {
      if (event.streams?.[0]) {
        setRemoteStream(event.streams[0]);
        InCallManager.setForceSpeakerphoneOn(true);
        InCallManager.setSpeakerphoneOn(true);
      }
    };

    const callRef = doc(db, 'calls', channelName);
    const callDoc = await getDoc(callRef);
    const isCallee = callDoc.exists() && callDoc.data()?.offer;

    if (!isCallee) {
      // ── Caller side ──────────────────────────────────
      const callerCandRef = collection(db, 'calls', channelName, 'callerCandidates');
      pc.current.onicecandidate = async ({ candidate }) => {
        if (candidate) await addDoc(callerCandRef, candidate.toJSON());
      };

      const offer = await pc.current.createOffer();
      await pc.current.setLocalDescription(offer);
      await setDoc(callRef, { offer: { type: offer.type, sdp: offer.sdp } });

      // Wait for answer
      const unsubCall = onSnapshot(callRef, async (snap) => {
        const data = snap.data();
        if (data?.answer && !pc.current.currentRemoteDescription) {
          await pc.current.setRemoteDescription(new RTCSessionDescription(data.answer));
          setJoined(true);
        }
      });

      // Receive callee ICE candidates
      const unsubCallee = onSnapshot(
        collection(db, 'calls', channelName, 'calleeCandidates'),
        (snap) => snap.docChanges().forEach(async (change) => {
          if (change.type === 'added')
            await pc.current.addIceCandidate(new RTCIceCandidate(change.doc.data()));
        }),
      );

      unsubscribers.current = [unsubCall, unsubCallee];
    } else {
      // ── Callee side ──────────────────────────────────
      const calleeCandRef = collection(db, 'calls', channelName, 'calleeCandidates');
      pc.current.onicecandidate = async ({ candidate }) => {
        if (candidate) await addDoc(calleeCandRef, candidate.toJSON());
      };

      await pc.current.setRemoteDescription(
        new RTCSessionDescription(callDoc.data().offer),
      );
      const answer = await pc.current.createAnswer();
      await pc.current.setLocalDescription(answer);
      await updateDoc(callRef, { answer: { type: answer.type, sdp: answer.sdp } });

      // Receive caller ICE candidates
      const unsubCaller = onSnapshot(
        collection(db, 'calls', channelName, 'callerCandidates'),
        (snap) => snap.docChanges().forEach(async (change) => {
          if (change.type === 'added')
            await pc.current.addIceCandidate(new RTCIceCandidate(change.doc.data()));
        }),
      );

      unsubscribers.current = [unsubCaller];
      setJoined(true);
    }
  };

  const leaveCall = async () => {
    unsubscribers.current.forEach(fn => fn());
    localStream.current?.getTracks().forEach(t => t.stop());
    pc.current?.close();
    InCallManager.stop();
    try { await deleteDoc(doc(db, 'calls', channelName)); } catch {}
    navigation.goBack();
  };

  const toggleMic = () => {
    localStream.current?.getAudioTracks().forEach(t => { t.enabled = !micOn; });
    setMicOn(v => !v);
  };

  const toggleCam = () => {
    localStream.current?.getVideoTracks().forEach(t => { t.enabled = !camOn; });
    setCamOn(v => !v);
  };

  useEffect(() => {
    return () => {
      unsubscribers.current.forEach(fn => fn());
      localStream.current?.getTracks().forEach(t => t.stop());
      pc.current?.close();
      InCallManager.stop();
    };
  }, []);

  const initials = (displayName || 'U').slice(0, 1).toUpperCase();

  // ── Pre-join ──────────────────────────────────────────────────────────────
  if (!localStreamState) {
    return (
      <SafeAreaView style={styles.preJoinContainer}>
        <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />
        <View style={styles.preHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather name="x" size={24} color={COLORS.textWhite} />
          </TouchableOpacity>
          <Text style={styles.preHeaderTitle}>
            {isGroup ? 'Group Call' : 'Video Call'}
          </Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.callerName}>{displayName || 'Unknown'}</Text>
          <Text style={styles.callerSub}>Tap Join to connect</Text>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Feather name="phone-off" size={22} color={COLORS.error} />
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.joinBtn} onPress={joinCall}>
            <Feather name="phone-call" size={22} color={COLORS.textWhite} />
            <Text style={styles.joinText}>Join Call</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ── Active call ───────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.callContainer}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />

      {remoteStream ? (
        <RTCView
          streamURL={remoteStream.toURL()}
          style={StyleSheet.absoluteFill}
          objectFit="cover"
          mirror={false}
        />
      ) : (
        <View style={styles.waitingContainer}>
          <View style={styles.waitingAvatar}>
            <Text style={styles.waitingInitials}>{initials}</Text>
          </View>
          <Text style={styles.waitingText}>Waiting for others to join…</Text>
        </View>
      )}

      {camOn && localStreamState && (
        <RTCView
          streamURL={localStreamState.toURL()}
          style={styles.localVideo}
          objectFit="cover"
          zOrder={1}
          mirror
        />
      )}

      <View style={styles.callHeader}>
        <View style={styles.callInfo}>
          <Feather name="phone-call" size={16} color={COLORS.textWhite} />
          <Text style={styles.callTitle} numberOfLines={1}>{displayName}</Text>
          {remoteStream && <Text style={styles.connectedBadge}>● Connected</Text>}
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={[styles.controlBtn, !micOn && styles.controlBtnOff]} onPress={toggleMic}>
          <Feather name={micOn ? 'mic' : 'mic-off'} size={22} color={micOn ? COLORS.textWhite : '#333'} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.endCallBtn} onPress={leaveCall}>
          <Feather name="phone-off" size={26} color={COLORS.textWhite} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.controlBtn, !camOn && styles.controlBtnOff]} onPress={toggleCam}>
          <Feather name={camOn ? 'video' : 'video-off'} size={22} color={camOn ? COLORS.textWhite : '#333'} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CallScreen;

const styles = StyleSheet.create({
  preJoinContainer: { flex: 1, backgroundColor: COLORS.background },
  preHeader: {
    backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14,
  },
  preHeaderTitle: { color: COLORS.textWhite, fontSize: 18, fontWeight: '700' },
  avatarSection: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  avatarCircle: {
    width: 110, height: 110, borderRadius: 55, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', elevation: 6,
  },
  avatarText: { fontSize: 48, color: COLORS.textWhite, fontWeight: '700' },
  callerName: { fontSize: 24, fontWeight: '700', color: COLORS.textDark, marginTop: 8 },
  callerSub: { fontSize: 14, color: COLORS.textMuted },
  actionRow: { flexDirection: 'row', gap: 20, paddingBottom: 40, paddingHorizontal: 30 },
  cancelBtn: {
    flex: 1, height: 56, borderRadius: 28, backgroundColor: COLORS.surface,
    borderWidth: 2, borderColor: COLORS.error, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  cancelText: { color: COLORS.error, fontWeight: '700', fontSize: 16 },
  joinBtn: {
    flex: 1, height: 56, borderRadius: 28, backgroundColor: COLORS.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, elevation: 4,
  },
  joinText: { color: COLORS.textWhite, fontWeight: '700', fontSize: 16 },
  callContainer: { flex: 1, backgroundColor: '#000' },
  waitingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  waitingAvatar: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
  },
  waitingInitials: { fontSize: 40, color: '#fff', fontWeight: '700' },
  waitingText: { color: 'rgba(255,255,255,0.7)', fontSize: 16 },
  localVideo: {
    position: 'absolute', top: 70, right: 16,
    width: 100, height: 140, borderRadius: 12,
    overflow: 'hidden', borderWidth: 2, borderColor: '#fff', elevation: 8,
  },
  callHeader: {
    position: 'absolute', top: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.45)', paddingHorizontal: 16, paddingVertical: 12,
  },
  callInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  callTitle: { color: COLORS.textWhite, fontWeight: '700', fontSize: 16 },
  connectedBadge: { color: '#4ade80', fontSize: 12, fontWeight: '600' },
  controls: {
    position: 'absolute', bottom: 40, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 24,
  },
  controlBtn: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center',
  },
  controlBtnOff: { backgroundColor: '#fff' },
  endCallBtn: {
    width: 68, height: 68, borderRadius: 34,
    backgroundColor: '#ef4444', justifyContent: 'center', alignItems: 'center', elevation: 6,
  },
});
