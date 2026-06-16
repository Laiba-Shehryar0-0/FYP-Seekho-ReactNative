import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <TextInput 
        placeholder="Search..." 
        placeholderTextColor="grey"
        style={styles.searchInput}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.gray400,
    borderRadius: 20,
    margin: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
});

export default SearchBar;
