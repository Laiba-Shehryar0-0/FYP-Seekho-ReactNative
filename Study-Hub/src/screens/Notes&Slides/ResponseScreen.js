import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  StatusBar,
  TouchableOpacity,
  Modal,
  PermissionsAndroid,
  Alert,
  Platform,
} from 'react-native';
import { Back} from '../../assets/Icons';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import ReactNativeBlobUtil from 'react-native-blob-util';
import * as Animatable from 'react-native-animatable';
import {COLORS} from '../../theme/colors';


const ResponseScreen = ({route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const topic = route.params?.topic;
  const createPDF = async () => {
    const htmlContent = `
    <h1>${topic}</h1>
    ${route.params?.response
      .split('\n')
      .map(line => {
        const cleanedLine = line.replace(/Paragraph \d+:/g, '').trim();
        if (cleanedLine.startsWith('Heading ')) {
          return `<h2>${cleanedLine.replace('Heading ', '').trim()}</h2>`;
        } else {
          return `<p>${cleanedLine}</p>`;
        }
      })
      .join('')}
  `;

    const fileName = 'Notes_' + (topic ? topic.replace(/\s+/g, '_') : 'Response');
    const options = {
      html: htmlContent,
      fileName,
      directory: 'Documents',
    };

    try {
      const file = await RNHTMLtoPDF.convert(options);

      if (Platform.OS === 'android' && Platform.Version >= 29) {
        // Android 10+ (including 13): use MediaStore API — no permission needed
        await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
          {name: fileName + '.pdf', parentFolder: '', mimeType: 'application/pdf'},
          'Download',
          file.filePath,
        );
      } else if (Platform.OS === 'android') {
        // Android 7–9: request legacy storage permission
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission Denied', 'Cannot save file without storage permission.');
          return;
        }
        const destPath = RNFS.DownloadDirectoryPath + '/' + fileName + '.pdf';
        await RNFS.copyFile(file.filePath, destPath);
      }

      setModalVisible(true);
    } catch (e) {
      console.error(e);
      Alert.alert('Download Failed', 'Could not save to Downloads. Please try again.');
    }
  };

  const renderFormattedText = () => {
    const formattedText = route.params?.response
      .split('\n')
      .map((line, index) => {
        const cleanedLine = line.replace(/Paragraph \d+:/g, '').trim();

        if (cleanedLine.startsWith('Heading ')) {
          return (
            <Text key={index} style={styles.heading}>
              {cleanedLine.replace('Heading ', '').trim()}
            </Text>
          );
        } else {
          return (
            <Text key={index} style={styles.paragraph}>
              {cleanedLine}
            </Text>
          );
        }
      });

    return formattedText;
  };

  return (
    <View style={styles.container}>

      {/* <StatusBar backgroundColor={COLORS.surfaceDeep} barStyle="light-content"> <Back
              width={30}
              height={30}
              onPress={() => {
                navigation.goBack();
              }}
            /></StatusBar> */}

      {/* <View style={styles.header}>

      </View> */}



      <Animatable.View animation="fadeInUpBig" style={styles.footer}>
        <ScrollView style={styles.container}>
          <View style={styles.content}>
            <Text style={styles.topic}>Topic : {topic}</Text>
            {renderFormattedText()}
          </View>
          <View style={{marginTop: 30, alignItems: 'center'}}>
            <TouchableOpacity style={styles.signIn} onPress={createPDF}>
              <View style={styles.signIn}>
                <Text
                  style={[
                    styles.textSign,
                    {
                      color: COLORS.textPrimary,
                    },
                  ]}>
                  Download Notes
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={{marginBottom: 80}}></View>
        </ScrollView>
      </Animatable.View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Your notes have been downloaded successfully. You can find them in your phone's Downloads folder.</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flex: 0.6,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 1,
    backgroundColor: COLORS.background,
  },
  signIn: {
    width: '87%',

    height: 50,
    marginHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    flexDirection: 'column',
    backgroundColor: COLORS.primary,
  },
  textSign: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  overlayStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.overlayDark, // Semi-transparent
    zIndex: 3,

  },
  footer: {
    flex: Platform.OS === 'ios' ? 3 : 5,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  topic: {
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: 20,
    color: COLORS.textPrimary,
    marginTop: 20,
  },
  content: {
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    color: COLORS.textPrimary,
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'left',
    color: COLORS.textPrimary,
  },
  paragraph: {
    fontSize: 16,
    textAlign: 'left',
    color: COLORS.textSecondary,
  },
  centeredView: {
    elevation:10,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: COLORS.surfaceBlue,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: COLORS.textPrimary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 2,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  closeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },
  closeButtonText: {
    color: COLORS.textWhite,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ResponseScreen;
