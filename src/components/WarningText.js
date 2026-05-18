import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { appWarningText } from '../utils/lottoUtils';

export default function WarningText() {
  return <Text style={styles.warning}>{appWarningText}</Text>;
}

const styles = StyleSheet.create({
  warning: {
    marginTop: 12,
    color: '#B71C1C',
    fontSize: 12,
    lineHeight: 18,
  },
});
