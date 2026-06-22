import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet, ActivityIndicator} from 'react-native';
import Pdf from 'react-native-pdf';
import {COLORS} from '../../theme/colors';

const PDFViewerScreen = ({route, navigation}) => {
  const {filePath, title, headerColor, accentColor} = route.params;
  const bgColor = headerColor || COLORS.navyDeep;
  const accent  = accentColor  || COLORS.orange;

  return (
    <View style={styles.container}>
      <View style={[styles.header, {backgroundColor: bgColor}]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={[styles.backText, {color: COLORS.orange}]}>← Back</Text>
        </TouchableOpacity>
        <View style={[styles.divider, {backgroundColor: accent}]} />
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
      </View>

      <Pdf
        source={{uri: `file://${filePath}`, cache: false}}
        style={styles.pdf}
        fitPolicy={0}
        renderActivityIndicator={() => (
          <ActivityIndicator size="large" color={bgColor} />
        )}
        onError={error => console.error('PDF error:', error)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.surface},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  backBtn: {paddingRight: 14},
  backText: {fontSize: 16, fontWeight: 'bold'},
  divider: {width: 2, height: 20, borderRadius: 1, marginRight: 14, opacity: 0.7},
  title: {color: COLORS.surface, fontSize: 16, fontWeight: '700', flex: 1},
  pdf: {flex: 1, width: '100%'},
});

export default PDFViewerScreen;
