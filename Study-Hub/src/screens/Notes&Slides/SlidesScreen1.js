import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  Alert,
  Modal,
} from 'react-native';
import {Searchbar} from 'react-native-paper';
import SimpleHeader from '../../components/SimpleHeader';
import {PP, PDF} from '../../assets/Icons';
import {COLORS} from '../../theme/colors';
import {GROQ_API_KEY} from '../../config/apiKeys';
import PptxGenJS from 'pptxgenjs';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';

const THEMES = {
  teal: {
    coverBg:     '2C4A5A',
    coverAccent: '4E8D9C',
    coverSub:    'A8CCD8',
    slideBg:     'EDF7FA',
    slideBorder: 'B8D8E4',
    accent:      '4E8D9C',
    titleColor:  '1E3D4F',
    bodyColor:   '2E5060',
    numColor:    '6A8D9A',
    label:       'Teal & White',
  },
  bw: {
    coverBg:     '111111',
    coverAccent: '555555',
    coverSub:    'AAAAAA',
    slideBg:     'FFFFFF',
    slideBorder: 'CCCCCC',
    accent:      '222222',
    titleColor:  '111111',
    bodyColor:   '333333',
    numColor:    '888888',
    label:       'Black & White',
  },
  dark: {
    coverBg:     '0A1628',
    coverAccent: '4A6FA5',
    coverSub:    '8BA8C8',
    slideBg:     'EDF1F7',
    slideBorder: 'A8B5C8',
    accent:      '4A6FA5',
    titleColor:  '0A1628',
    bodyColor:   '1E3050',
    numColor:    '5A7090',
    label:       'Dark Blue & Grey',
  },
};

const SlidesScreen1 = ({navigation}) => {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [bounceValue] = useState(new Animated.Value(0));
  const [showTemplateModal, setShowTemplateModal] = useState(false);

  useEffect(() => {
    startBounceAnimation();
  }, []);

  const startBounceAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceValue, {toValue: 1, duration: 600, easing: Easing.inOut(Easing.quad), useNativeDriver: true}),
        Animated.timing(bounceValue, {toValue: 0, duration: 600, easing: Easing.inOut(Easing.quad), useNativeDriver: true}),
      ]),
    ).start();
  };

  const interpolateBounce = bounceValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -15, 0],
  });

  const fetchContent = async () => {
    if (!userInput.trim()) {
      Alert.alert('Input Required', 'Please enter a topic first.');
      return null;
    }
    const apiResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Authorization: `Bearer ${GROQ_API_KEY}`},
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{
          role: 'user',
          content: `Create a 10-slide educational presentation about the topic below.\nReturn EXACTLY 10 slides. For each slide use this exact format — plain text only, no hashtags, no asterisks, no markdown:\n\nTITLE: [slide title]\nCONTENT: [2-3 informative sentences]\n\nTopic: ${userInput}`,
        }],
        max_tokens: 2500,
      }),
    });
    const data = await apiResponse.json();
    if (data.error) throw new Error(data.error.message);
    return data.choices[0].message.content;
  };

  const parseSlides = text => {
    // Primary: TITLE:/CONTENT: format
    const chunks = text.split(/\n(?=TITLE:)/i).map(c => c.trim()).filter(Boolean);
    if (chunks.length >= 5) {
      const parsed = chunks.map(chunk => {
        const tm = chunk.match(/^TITLE:\s*(.+?)(?:\n|$)/im);
        const cm = chunk.match(/CONTENT:\s*([\s\S]+)/im);
        return {
          heading: tm ? tm[1].replace(/[*_#]/g, '').trim() : '',
          body: cm ? cm[1].replace(/\n+/g, ' ').replace(/[*_#]/g, '').trim() : '',
        };
      }).filter(s => s.heading.length > 0 && s.body.length > 0);
      if (parsed.length >= 5) return parsed;
    }
    // Fallback: paragraph groups with markdown stripping
    const groups = text.split(/\n\n+/).map(g => g.trim()).filter(Boolean);
    return groups.map(group => {
      const lines = group.split('\n').map(l => l.trim()).filter(Boolean);
      const heading = (lines[0] || '')
        .replace(/^#{1,6}\s*/g, '').replace(/^(?:slide\s*)?\d+[.:)]\s*/i, '')
        .replace(/^TITLE:\s*/i, '').replace(/^Heading\s*/i, '')
        .replace(/\*\*/g, '').replace(/[*_]/g, '').trim();
      const body = lines.slice(1).join(' ')
        .replace(/^CONTENT:\s*/i, '').replace(/\*\*/g, '').replace(/[*_]/g, '').trim();
      return {heading, body};
    }).filter(s => s.heading.length > 0 && s.body.length > 0);
  };

  const handleGenerateNotes = async () => {
    setLoadingMsg('Generating notes…');
    setIsLoading(true);
    try {
      const text = await fetchContent();
      if (!text) return;
      navigation.navigate('ResponseScreen', {response: text, topic: userInput});
    } catch (e) {
      Alert.alert('Error', 'Failed to generate notes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSlides = () => {
    if (!userInput.trim()) {
      Alert.alert('Input Required', 'Please enter a topic first.');
      return;
    }
    setShowTemplateModal(true);
  };

  const handleSelectTemplate = async themeKey => {
    setShowTemplateModal(false);
    setLoadingMsg('Generating slides…');
    setIsLoading(true);
    const t = THEMES[themeKey];

    try {
      const text = await fetchContent();
      if (!text) return;

      const slides = parseSlides(text);
      if (slides.length === 0) {
        Alert.alert('Error', 'Could not parse slide content. Please try again.');
        return;
      }

      setLoadingMsg('Building PowerPoint…');

      const pptx = new PptxGenJS();
      pptx.layout = 'LAYOUT_WIDE'; // 16:9, 13.33" × 7.5"
      pptx.title   = userInput;
      pptx.author  = 'Seekho Study Hub';
      pptx.subject = `${userInput} — AI Presentation`;

      // ── Cover slide ───────────────────────────────────────────────────
      const cover = pptx.addSlide();

      // Full background
      cover.addShape('rect', {
        x: 0, y: 0, w: '100%', h: '100%',
        fill: {color: t.coverBg},
      });

      // Accent bottom strip
      cover.addShape('rect', {
        x: 0, y: 6.0, w: '100%', h: 1.5,
        fill: {color: t.coverAccent, transparency: 65},
      });

      // Thin decorative line
      cover.addShape('rect', {
        x: 4.5, y: 5.6, w: 4.33, h: 0.05,
        fill: {color: t.coverAccent},
      });

      // Badge label
      cover.addText('PRESENTATION', {
        x: 1, y: 1.5, w: 11.33, h: 0.45,
        fontSize: 11, bold: false, color: t.coverSub,
        align: 'center', charSpacing: 6,
      });

      // Main title
      cover.addText(userInput, {
        x: 0.5, y: 2.1, w: 12.33, h: 2.5,
        fontSize: 44, bold: true, color: 'FFFFFF',
        align: 'center', wrap: true, lineSpacingMultiple: 1.1,
      });

      // Subtitle
      cover.addText(`Generated with AI  •  ${slides.length} Slides`, {
        x: 1, y: 4.9, w: 11.33, h: 0.5,
        fontSize: 15, color: t.coverSub, align: 'center',
      });

      // ── Content slides ────────────────────────────────────────────────
      slides.forEach((slide, i) => {
        const s = pptx.addSlide();

        // Slide background
        s.addShape('rect', {
          x: 0, y: 0, w: '100%', h: '100%',
          fill: {color: t.slideBg},
        });

        // Left accent bar
        s.addShape('rect', {
          x: 0.28, y: 0.45, w: 0.09, h: 1.55,
          fill: {color: t.accent},
        });

        // Slide number
        s.addText(`SLIDE ${i + 1} OF ${slides.length}`, {
          x: 0.52, y: 0.45, w: 12, h: 0.3,
          fontSize: 9, color: t.numColor,
          charSpacing: 2, bold: false,
        });

        // Heading
        s.addText(slide.heading, {
          x: 0.52, y: 0.85, w: 12.5, h: 1.4,
          fontSize: 32, bold: true, color: t.titleColor,
          wrap: true, lineSpacingMultiple: 1.1,
        });

        // Divider line
        s.addShape('rect', {
          x: 0.52, y: 2.38, w: 12.4, h: 0.04,
          fill: {color: t.slideBorder},
        });

        // Body text
        s.addText(slide.body, {
          x: 0.52, y: 2.55, w: 12.4, h: 4.6,
          fontSize: 17, color: t.bodyColor,
          wrap: true, lineSpacingMultiple: 1.65,
          valign: 'top',
        });

        // Slide number (bottom right)
        s.addText(`${i + 1}`, {
          x: 12.5, y: 7.1, w: 0.6, h: 0.3,
          fontSize: 9, color: t.numColor, align: 'right',
        });
      });

      // Write PPTX as base64 and save
      const base64Data = await pptx.write({outputType: 'base64'});
      const safeName = userInput.replace(/[^a-zA-Z0-9]/g, '_');
      const fileName = `${safeName}_Slides.pptx`;
      const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      await RNFS.writeFile(filePath, base64Data, 'base64');

      setIsLoading(false);

      // Open with device's office app (Google Slides, WPS, etc.)
      await FileViewer.open(filePath, {
        showOpenWithDialog: true,
        displayName: `${userInput} Slides`,
      });

    } catch (error) {
      console.error('Slides error:', error);
      setIsLoading(false);
      Alert.alert('Error', 'Failed to generate slides. Please try again.');
    }
  };

  return (
    <>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.cyan} />
          <Text style={styles.loadingText}>{loadingMsg}</Text>
        </View>
      ) : (
        <>
          <SimpleHeader headerText="Notes & Slides" />
          <View style={styles.container}>
            <Searchbar
              placeholder="Enter Your Topic"
              onChangeText={setUserInput}
              value={userInput}
              style={{backgroundColor: COLORS.surface}}
            />
            <View style={{flexDirection: 'column', marginTop: 80, alignItems: 'center'}}>
              <TouchableOpacity style={styles.signIn} onPress={handleGenerateSlides}>
                <PP width={53} height={53} style={{marginTop: 1}} />
                <Text style={[styles.textSign, {color: COLORS.textPrimary}]}>Generate Slides</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.signIn, {marginTop: 15}]} onPress={handleGenerateNotes}>
                <PDF width={53} height={53} style={{marginTop: 1}} />
                <Text style={[styles.textSign, {color: COLORS.textPrimary}]}>Generate Notes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}

      {/* Template picker modal */}
      <Modal visible={showTemplateModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Choose a Template</Text>
            <Text style={styles.modalSub}>Select a style for your slides</Text>
            <View style={styles.templateRow}>
              {Object.entries(THEMES).map(([key, theme]) => (
                <TouchableOpacity
                  key={key}
                  style={styles.templateCard}
                  onPress={() => handleSelectTemplate(key)}>
                  <View style={[styles.previewCover, {backgroundColor: `#${theme.coverBg}`}]}>
                    <View style={styles.previewTitle} />
                    <View style={styles.previewSub} />
                  </View>
                  <View style={[styles.previewSlide, {backgroundColor: `#${theme.slideBg}`}]}>
                    <View style={[styles.previewAccent, {backgroundColor: `#${theme.accent}`}]} />
                    <View style={styles.previewLines}>
                      <View style={[styles.previewLine, {backgroundColor: `#${theme.titleColor}`}]} />
                      <View style={[styles.previewLine, {width: '60%', backgroundColor: `#${theme.bodyColor}`, opacity: 0.5}]} />
                    </View>
                  </View>
                  <Text style={styles.templateLabel}>{theme.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowTemplateModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Animated.View style={[styles.addButton, {transform: [{translateY: interpolateBounce}]}]}>
        <TouchableOpacity onPress={() => navigation.navigate('AiChat')}>
          <Image source={require('../../assets/images/chatbot.png')} style={styles.image} />
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background},
  loadingText: {marginTop: 14, fontSize: 16, color: COLORS.textPrimary},
  image: {width: 40, height: 40},
  addButton: {
    position: 'absolute', bottom: 0, right: 20,
    width: 60, height: 60,
    backgroundColor: COLORS.accentDark,
    borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 80,
  },
  container: {
    width: '95%', backgroundColor: COLORS.background,
    borderRadius: 25, margin: 10, marginTop: 30, marginBottom: 20, padding: 15,
  },
  signIn: {
    width: '47%', height: 120, marginHorizontal: 5,
    justifyContent: 'center', alignItems: 'center',
    borderRadius: 20, flexDirection: 'column', backgroundColor: COLORS.surfaceBlue,
  },
  textSign: {fontSize: 14, fontWeight: 'bold', textAlign: 'center'},

  /* Modal */
  modalOverlay: {flex: 1, backgroundColor: COLORS.overlayDark45, justifyContent: 'flex-end'},
  modalContainer: {
    backgroundColor: COLORS.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 24, paddingBottom: 36,
  },
  modalTitle: {fontSize: 20, fontWeight: 'bold', color: COLORS.slideCaptionDark, textAlign: 'center', marginBottom: 4},
  modalSub: {fontSize: 13, color: COLORS.slideMutedBlue, textAlign: 'center', marginBottom: 20},
  templateRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20},
  templateCard: {
    width: '31%', borderRadius: 12, overflow: 'hidden',
    borderWidth: 1.5, borderColor: COLORS.slideBorderBlue, backgroundColor: COLORS.surfaceMuted,
  },
  previewCover: {height: 52, padding: 8, justifyContent: 'flex-end'},
  previewTitle: {height: 7, backgroundColor: COLORS.overlayWhite85, borderRadius: 3, marginBottom: 5, width: '70%', alignSelf: 'center'},
  previewSub: {height: 4, backgroundColor: COLORS.overlayWhite45, borderRadius: 2, width: '45%', alignSelf: 'center'},
  previewSlide: {flexDirection: 'row', alignItems: 'center', padding: 8},
  previewAccent: {width: 3, height: 28, borderRadius: 2, marginRight: 6},
  previewLines: {flex: 1},
  previewLine: {height: 4, borderRadius: 2, marginBottom: 4, width: '100%'},
  templateLabel: {fontSize: 11, fontWeight: '600', color: COLORS.slideOverlayBg, textAlign: 'center', paddingVertical: 8, backgroundColor: COLORS.surfaceAlt},
  cancelBtn: {alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 40, borderRadius: 20, backgroundColor: COLORS.background},
  cancelText: {fontSize: 15, color: COLORS.slideBodyColor, fontWeight: '600'},
});

export default SlidesScreen1;
