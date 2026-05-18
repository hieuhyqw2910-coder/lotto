import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { getDrawHistory } from '../services/lottoService';
import { analyzeFrequency } from '../utils/lottoUtils';
import WarningText from '../components/WarningText';

export default function AnalysisScreen() {
  const analysis = analyzeFrequency(getDrawHistory());

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Số nóng</Text>
      <Text>{analysis.hotNumbers.map((x) => `${x.number}(${x.count})`).join(', ')}</Text>
      <Text style={styles.title}>Số lạnh</Text>
      <Text>{analysis.coldNumbers.map((x) => `${x.number}(${x.count})`).join(', ')}</Text>
      <Text style={styles.title}>Tần suất chẵn/lẻ</Text>
      <Text>Chẵn: {analysis.oddEven.even} | Lẻ: {analysis.oddEven.odd}</Text>
      <Text style={styles.title}>Tần suất cao/thấp</Text>
      <Text>Thấp (1-22): {analysis.lowHigh.low} | Cao (23-45): {analysis.lowHigh.high}</Text>
      <Text style={styles.title}>Cặp số hay đi cùng</Text>
      {analysis.topPairs.map((p) => <Text key={p.pair}>- {p.pair}: {p.count} lần</Text>)}
      <WarningText />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { marginTop: 14, marginBottom: 6, color: '#0D47A1', fontWeight: '700' },
});
