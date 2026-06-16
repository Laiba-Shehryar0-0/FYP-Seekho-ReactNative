import React, {useState} from 'react';
import {View, StyleSheet, TouchableOpacity, Image, Text, Alert} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Camera, Gallery, Icon} from '../../assets/Icons';
import {db} from '../../../firebase';
import {doc, setDoc} from 'firebase/firestore';
import {useUser} from '../../../UserContext';
import {COLORS} from '../../theme/colors';
import axios from 'axios';

import { GROQ_API_KEY } from '@env';

const MODELS = [
  'llama-3.2-11b-vision-preview',
  'llama-3.2-90b-vision-preview',
  'meta-llama/llama-4-scout-17b-16e-instruct',
];

const CameraScreen = () => {
  const {user} = useUser();
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const docId = user?.email;

  const saveToFirestore = async imageDescription => {
    if (!docId) {
      Alert.alert('Error', 'Not logged in. Please log in and try again.');
      return;
    }
    try {
      await setDoc(doc(db, 'model', docId), {data: imageDescription});
      Alert.alert(
        'Done ✓',
        `3D model data saved!\n\nNow open this in your browser:\nlocalhost:8083`,
      );
    } catch (err) {
      Alert.alert('Firestore Error', err.message);
    }
  };

  const analyzeImage = async base64Image => {
    for (let i = 0; i < MODELS.length; i++) {
      setStatus(`Analyzing with model ${i + 1}/${MODELS.length}...`);
      try {
        const res = await axios.post(
          'https://api.groq.com/openai/v1/chat/completions',
          {
            model: MODELS[i],
            messages: [
              {
                role: 'user',
                content: [
                  {
                    type: 'text',
                    text: 'Analyze this data structure image. Identify the type (singly, doubly, stack, queue, or array) and the values in each node/box. Reply ONLY in this exact format with no extra text: Linked_List_name: singly, Total_boxes: 4, Value_1: 10, Value_2: 20, Value_3: 30, Value_4: 40',
                  },
                  {
                    type: 'image_url',
                    image_url: {url: `data:image/jpeg;base64,${base64Image}`},
                  },
                ],
              },
            ],
            max_tokens: 300,
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${GROQ_API_KEY}`,
            },
          },
        );
        const result = res.data.choices[0].message.content;
        setStatus('Saving to Firebase...');
        await saveToFirestore(result);
        setStatus('');
        return;
      } catch (err) {
        const errStatus = err?.response?.status;
        const msg = err?.response?.data?.error?.message || err.message;
        console.warn(`Model ${MODELS[i]} failed (${errStatus}): ${msg}`);
        if (i === MODELS.length - 1) {
          Alert.alert('Error', `All models failed.\nLast error (${errStatus}): ${msg}`);
          setStatus('');
        }
      }
    }
  };

  const processImage = async (base64Image, uri) => {
    setImageUri(uri);
    setLoading(true);
    setStatus('Sending to GROQ...');
    await analyzeImage(base64Image);
    setLoading(false);
  };

  const handleSelectFromGallery = () => {
    launchImageLibrary(
      {mediaType: 'photo', includeBase64: true, quality: 0.3, maxWidth: 512, maxHeight: 512},
      async response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Gallery Error', response.errorMessage || response.errorCode);
          return;
        }
        const base64 = response.assets?.[0]?.base64;
        const uri = response.assets?.[0]?.uri;
        if (!base64) {
          Alert.alert('Error', 'Could not read image. Try a different photo.');
          return;
        }
        await processImage(base64, uri);
      },
    );
  };

  const handleTakePicture = () => {
    launchCamera(
      {mediaType: 'photo', includeBase64: true, quality: 0.3, maxWidth: 512, maxHeight: 512, saveToPhotos: true},
      async response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Camera Error', response.errorMessage || response.errorCode);
          return;
        }
        const base64 = response.assets?.[0]?.base64;
        const uri = response.assets?.[0]?.uri;
        if (!base64) {
          Alert.alert('Error', 'Could not read image from camera.');
          return;
        }
        await processImage(base64, uri);
      },
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        {imageUri ? (
          <Image source={{uri: imageUri}} style={styles.preview} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Select a data structure image to generate 3D model
            </Text>
          </View>
        )}
      </View>

      {(loading || status) ? (
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{status || 'Processing...'}</Text>
        </View>
      ) : null}

      <View style={styles.buttonPanel}>
        <TouchableOpacity style={styles.iconBtn} onPress={handleSelectFromGallery}>
          <Gallery />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn} onPress={handleTakePicture}>
          <Camera />
        </TouchableOpacity>
        <View style={styles.iconBtn}>
          <Icon />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, alignItems: 'center', backgroundColor: COLORS.background},
  cameraContainer: {
    width: '90%', height: '70%', margin: 20, borderRadius: 15,
    backgroundColor: COLORS.background, justifyContent: 'center',
    alignItems: 'center', overflow: 'hidden',
  },
  placeholder: {
    width: '100%', height: '100%', justifyContent: 'center',
    alignItems: 'center', backgroundColor: COLORS.surfaceBlue,
  },
  placeholderText: {
    color: COLORS.textSecondary, textAlign: 'center', paddingHorizontal: 20,
  },
  preview: {width: '100%', height: '100%'},
  statusBox: {
    backgroundColor: COLORS.primary, paddingHorizontal: 20,
    paddingVertical: 10, borderRadius: 20, marginBottom: 10,
  },
  statusText: {color: '#fff', fontWeight: '600'},
  buttonPanel: {
    flexDirection: 'row', justifyContent: 'space-around',
    width: '100%', padding: 10,
  },
  iconBtn: {marginTop: 5, alignItems: 'center', justifyContent: 'center'},
});

export default CameraScreen;
