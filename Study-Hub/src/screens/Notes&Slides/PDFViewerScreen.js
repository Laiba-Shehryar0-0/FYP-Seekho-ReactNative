import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet, ActivityIndicator} from 'react-native';
import Pdf from 'react-native-pdf';
import {COLORS} from '../../theme/colors';

const PDFViewerScreen = ({route, navigation}) => {
  const {filePath, title} = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
      </View>

      <Pdf
        source={{uri: `file://${filePath}`, cache: false}}
        style={styles.pdf}
        renderActivityIndicator={() => (
          <ActivityIndicator size="large" color={COLORS.navyDeep} />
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
    backgroundColor: COLORS.navyDeep,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  backBtn: {paddingRight: 12},
  backText: {color: COLORS.orange, fontSize: 16, fontWeight: 'bold'},
  title: {color: COLORS.surface, fontSize: 15, fontWeight: '600', flex: 1},
  pdf: {flex: 1, width: '100%'},
});

export default PDFViewerScreen;
