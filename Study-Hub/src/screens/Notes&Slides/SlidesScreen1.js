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
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import {PP, PDF} from '../../assets/Icons';
import {COLORS} from '../../theme/colors';
import { GROQ_API_KEY } from '../../config/apiKeys';

const THEMES = {
  teal: {
    coverGradient: 'linear-gradient(135deg, #2C4A5A 0%, #4E8D9C 100%)',
    coverH1:       COLORS.surface,
    coverP:        COLORS.primaryPale,
    coverLine:     COLORS.primaryMid,
    badgeBg:       'rgba(255,255,255,0.18)',
    badgeColor:    '#C8E0E8',
    bodyBg:        COLORS.surfaceBlue,
    slideBg:       COLORS.surface,
    slideBorder:   '#DDE6ED',
    accent:        COLORS.primary,
    titleColor:    '#2C4A5A',
    bodyColor:     '#4A6070',
    numColor:      '#9BAAB5',
    colBorder:     '#DDE6ED',
    previewColor:  COLORS.primary,
    label:         'Teal & White',
  },
  bw: {
    coverGradient: 'linear-gradient(135deg, #111111 0%, #333333 100%)',
    coverH1:       COLORS.surface,
    coverP:        COLORS.textPlaceholder,
    coverLine:     COLORS.gray600,
    badgeBg:       'rgba(255,255,255,0.12)',
    badgeColor:    COLORS.borderLight,
    bodyBg:        COLORS.surface,
    slideBg:       COLORS.surface,
    slideBorder:   COLORS.borderLight,
    accent:        COLORS.gray900,
    titleColor:    COLORS.textBlackest,
    bodyColor:     COLORS.gray800,
    numColor:      COLORS.textLight,
    colBorder:     COLORS.borderLight,
    previewColor:  COLORS.gray900,
    label:         'Black & White',
  },
  dark: {
    coverGradient: 'linear-gradient(135deg, #0A1628 0%, #1E3A5F 100%)',
    coverH1:       COLORS.surface,
    coverP:        '#8BA8C8',
    coverLine:     '#4A6FA5',
    badgeBg:       'rgba(255,255,255,0.10)',
    badgeColor:    '#8BA8C8',
    bodyBg:        '#E8ECF0',
    slideBg:       COLORS.surface,
    slideBorder:   '#B8C5D0',
    accent:        '#4A6FA5',
    titleColor:    '#0A1628',
    bodyColor:     '#3A4A5A',
    numColor:      '#7A8A9A',
    colBorder:     '#B8C5D0',
    previewColor:  '#1E3A5F',
    label:         'Dark Blue & Grey',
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
        Animated.timing(bounceValue, {
          toValue: 1,
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bounceValue, {
          toValue: 0,
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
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
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: `Create a 10-slide presentation on the topic below. For each slide write "Heading" followed by the slide title, then a paragraph of content. Provide exactly 10 headings.\n\nTopic: ${userInput}`,
          },
        ],
        max_tokens: 1800,
      }),
    });
    const responseData = await apiResponse.json();
    if (responseData.error) {
      throw new Error(responseData.error.message);
    }
    return responseData.choices[0].message.content;
  };

  const handleGenerateNotes = async () => {
    setLoadingMsg('Generating notes…');
    setIsLoading(true);
    try {
      const text = await fetchContent();
      if (!text) return;
      navigation.navigate('ResponseScreen', {response: text, topic: userInput});
    } catch (error) {
      console.error('Notes error:', error);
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

  const handleSelectTemplate = async (themeKey) => {
    setShowTemplateModal(false);
    setLoadingMsg('Generating slides…');
    setIsLoading(true);
    const t = THEMES[themeKey];
    try {
      const text = await fetchContent();
      if (!text) return;

      const groups = text
        .split(/\n\n+/)
        .map(g => g.trim())
        .filter(Boolean);

      const slides = groups
        .map(group => {
          const lines = group.split('\n').map(l => l.trim()).filter(Boolean);
          const heading = lines[0]
            .replace(/^Heading\s*/i, '')
            .replace(/^\d+[.:]\s*/, '')
            .trim();
          const body = lines.slice(1).join(' ');
          return {heading, body};
        })
        .filter(s => s.heading.length > 0);

      const slideHtml = slides
        .map((s, i) => {
          const useTwoCols = i % 3 === 2 && s.body.length > 120;
          const mid = Math.floor(s.body.length / 2);
          const col1 = s.body.substring(0, mid);
          const col2 = s.body.substring(mid);

          return `
          <div class="slide">
            <div class="slide-header">
              <div class="slide-accent"></div>
              <div>
                <div class="slide-number">SLIDE ${i + 1} OF ${slides.length}</div>
                <h2 class="slide-title">${s.heading}</h2>
              </div>
            </div>
            ${useTwoCols
              ? `<div class="two-col">
                   <div class="col">${col1}</div>
                   <div class="col col-right">${col2}</div>
                 </div>`
              : `<p class="slide-body">${s.body}</p>`
            }
          </div>`;
        })
        .join('');

      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8"/>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: 'Helvetica Neue', Arial, sans-serif; background: ${t.bodyBg}; }

            .cover {
              background: ${t.coverGradient};
              padding: 46px 40px 40px;
              text-align: center;
            }
            .cover-badge {
              display: inline-block;
              background: ${t.badgeBg};
              color: ${t.badgeColor};
              font-size: 11px;
              letter-spacing: 3px;
              text-transform: uppercase;
              padding: 5px 16px;
              border-radius: 20px;
              margin-bottom: 20px;
            }
            .cover h1 { color: ${t.coverH1}; font-size: 38px; line-height: 1.25; margin-bottom: 12px; }
            .cover p  { color: ${t.coverP}; font-size: 16px; }
            .cover-line { width: 60px; height: 3px; background: ${t.coverLine}; margin: 18px auto 0; border-radius: 2px; }

            .slide {
              background: ${t.slideBg};
              padding: 18px 30px 16px;
              border-bottom: 2px solid ${t.slideBorder};
              page-break-inside: avoid;
            }
            .slide-header { display: flex; align-items: flex-start; margin-bottom: 14px; }
            .slide-accent {
              width: 5px; min-height: 50px;
              background: ${t.accent}; border-radius: 3px;
              margin-right: 14px; flex-shrink: 0;
            }
            .slide-number { font-size: 10px; color: ${t.numColor}; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 5px; }
            .slide-title  { font-size: 26px; font-weight: bold; color: ${t.titleColor}; line-height: 1.2; }
            .slide-body   { font-size: 20px; color: ${t.bodyColor}; line-height: 1.8; }

            .two-col { display: flex; }
            .col { flex: 1; font-size: 20px; color: ${t.bodyColor}; line-height: 1.8; }
            .col-right { padding-left: 18px; border-left: 2px solid ${t.colBorder}; margin-left: 18px; }
          </style>
        </head>
        <body>
          <div class="cover">
            <div class="cover-badge">Presentation</div>
            <h1>${userInput}</h1>
            <p>Generated with AI &mdash; ${slides.length} Slides</p>
            <div class="cover-line"></div>
          </div>
          ${slideHtml}
        </body>
        </html>
      `;

      const options = {
        html,
        fileName: `slides_${userInput.replace(/\s+/g, '_')}`,
        directory: 'Documents',
        base64: false,
      };

      const file = await RNHTMLtoPDF.convert(options);
      navigation.navigate('PDFViewer', {filePath: file.filePath, title: userInput});
    } catch (error) {
      console.error('Slides error:', error);
      Alert.alert('Error', 'Failed to generate slides. Please try again.');
    } finally {
      setIsLoading(false);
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
                  {/* Mini preview */}
                  <View style={[styles.previewCover, {backgroundColor: theme.previewColor}]}>
                    <View style={styles.previewTitle} />
                    <View style={styles.previewSub} />
                  </View>
                  <View style={styles.previewSlide}>
                    <View style={[styles.previewAccent, {backgroundColor: theme.accent}]} />
                    <View style={styles.previewLines}>
                      <View style={[styles.previewLine, {backgroundColor: theme.titleColor}]} />
                      <View style={[styles.previewLine, {width: '60%', backgroundColor: theme.bodyColor, opacity: 0.5}]} />
                    </View>
                  </View>
                  <Text style={styles.templateLabel}>{theme.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setShowTemplateModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Animated.View
        style={[styles.addButton, {transform: [{translateY: interpolateBounce}]}]}>
        <TouchableOpacity onPress={() => navigation.navigate('AiChat')}>
          <Image
            source={require('../../assets/images/chatbot.png')}
            style={styles.image}
          />
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 14,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  image: {width: 40, height: 40},
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 20,
    width: 60,
    height: 60,
    backgroundColor: COLORS.accentDark,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 80,
  },
  container: {
    width: '95%',
    backgroundColor: COLORS.background,
    borderRadius: 25,
    margin: 10,
    marginTop: 30,
    marginBottom: 20,
    padding: 15,
  },
  signIn: {
    width: '47%',
    height: 120,
    marginHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    flexDirection: 'column',
    backgroundColor: COLORS.surfaceBlue,
  },
  textSign: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  /* Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlayDark45,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.slideCaptionDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  modalSub: {
    fontSize: 13,
    color: COLORS.slideMutedBlue,
    textAlign: 'center',
    marginBottom: 20,
  },
  templateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  templateCard: {
    width: '31%',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: COLORS.slideBorderBlue,
    backgroundColor: COLORS.surfaceMuted,
  },
  previewCover: {
    height: 52,
    padding: 8,
    justifyContent: 'flex-end',
  },
  previewTitle: {
    height: 7,
    backgroundColor: COLORS.overlayWhite85,
    borderRadius: 3,
    marginBottom: 5,
    width: '70%',
    alignSelf: 'center',
  },
  previewSub: {
    height: 4,
    backgroundColor: COLORS.overlayWhite45,
    borderRadius: 2,
    width: '45%',
    alignSelf: 'center',
  },
  previewSlide: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: COLORS.surface,
  },
  previewAccent: {
    width: 3,
    height: 28,
    borderRadius: 2,
    marginRight: 6,
  },
  previewLines: {flex: 1},
  previewLine: {
    height: 4,
    borderRadius: 2,
    marginBottom: 4,
    width: '100%',
  },
  templateLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.slideOverlayBg,
    textAlign: 'center',
    paddingVertical: 8,
    backgroundColor: COLORS.surfaceAlt,
  },
  cancelBtn: {
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
  },
  cancelText: {
    fontSize: 15,
    color: COLORS.slideBodyColor,
    fontWeight: '600',
  },
});

export default SlidesScreen1;
