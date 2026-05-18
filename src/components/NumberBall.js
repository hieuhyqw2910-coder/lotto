import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function NumberBall({ number, bonus = false }) {
  return (
    <View style={[styles.ball, bonus && styles.bonusBall]}>
      <Text style={styles.text}>{number}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ball: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  bonusBall: { backgroundColor: '#0D47A1' },
  text: { color: '#fff', fontWeight: '700' },
});
