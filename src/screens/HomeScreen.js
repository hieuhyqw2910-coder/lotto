import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NumberBall from '../components/NumberBall';
import WarningText from '../components/WarningText';
import { getLatestDraw } from '../services/lottoService';

export default function HomeScreen() {
  const latest = getLatestDraw();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kỳ quay mới nhất: #{latest.round}</Text>
      <Text style={styles.date}>Ngày quay: {latest.date}</Text>
      <View style={styles.row}>{latest.numbers.map((n) => <NumberBall key={n} number={n} />)}</View>
      <Text style={styles.bonusText}>Số bonus</Text>
      <View style={styles.row}><NumberBall number={latest.bonus} bonus /></View>
      <WarningText />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#0D47A1' },
  date: { marginTop: 6, color: '#455A64' },
  row: { flexDirection: 'row', marginTop: 14, flexWrap: 'wrap' },
  bonusText: { marginTop: 14, fontWeight: '600', color: '#0D47A1' },
});
