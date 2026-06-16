import messaging from '@react-native-firebase/messaging';
import { collection, query, where, getDocs, getFirestore, updateDoc } from 'firebase/firestore';
import { COLORS } from '../theme/colors';
import { FCM_SERVER_KEY } from '../config/apiKeys';

// Save FCM token to the user's Firestore document
export const saveFCMToken = async (userEmail) => {
  try {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) return;

    const token = await messaging().getToken();
    if (!token || !userEmail) return;

    const db = getFirestore();
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('Email', '==', userEmail));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      const userDocRef = snapshot.docs[0].ref;
      await updateDoc(userDocRef, { fcmToken: token });
    }
  } catch (error) {
    console.log('FCM token save error:', error);
  }
};

// Get FCM token for a given email
export const getFCMToken = async (email) => {
  try {
    const db = getFirestore();
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('Email', '==', email));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return snapshot.docs[0].data().fcmToken || null;
    }
    return null;
  } catch (error) {
    console.log('Get FCM token error:', error);
    return null;
  }
};

// Send push notification via FCM REST API
export const sendPushNotification = async (recipientToken, senderName, message) => {
  if (!recipientToken) return;

  try {
    await fetch('https://fcm.googleapis.com/fcm/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `key=${FCM_SERVER_KEY}`,
      },
      body: JSON.stringify({
        to: recipientToken,
        notification: {
          title: senderName || 'New Message',
          body: message,
          color: COLORS.primary,
          sound: 'default',
        },
        data: {
          type: 'direct_message',
        },
        priority: 'high',
      }),
    });
  } catch (error) {
    console.log('Send notification error:', error);
  }
};
