import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getDrawHistory } from '../services/lottoService';
import { generateMultipleSets } from '../utils/lottoUtils';
import WarningText from '../components/WarningText';

const modes = ['Random thông minh', 'Số nóng', 'Số lạnh', 'Cân bằng'];

export default function GeneratorScreen() {
  const [mode, setMode] = useState(modes[0]);
  const [count, setCount] = useState(1);
  const [sets, setSets] = useState([]);

  const generate = () => setSets(generateMultipleSets(count, mode, getDrawHistory()));

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.label}>Chế độ tạo số</Text>
      <View style={styles.rowWrap}>
        {modes.map((m) => (
          <Pressable key={m} style={[styles.chip, mode === m && styles.chipActive]} onPress={() => setMode(m)}>
            <Text style={mode === m ? styles.chipTextActive : styles.chipText}>{m}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Số bộ muốn tạo: {count}</Text>
      <View style={styles.rowWrap}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable key={n} style={[styles.countBtn, count === n && styles.countActive]} onPress={() => setCount(n)}>
            <Text style={count === n ? styles.chipTextActive : styles.chipText}>{n}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.genBtn} onPress={generate}><Text style={styles.genText}>Tạo bộ số</Text></Pressable>

      {sets.map((set, i) => <Text key={`${set.join('-')}-${i}`} style={styles.result}>Bộ {i + 1}: {set.join(' - ')}</Text>)}
      <WarningText />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  label: { marginBottom: 8, marginTop: 12, fontWeight: '700', color: '#0D47A1' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderWidth: 1, borderColor: '#90CAF9', padding: 8, borderRadius: 8, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: '#1976D2' },
  chipText: { color: '#1976D2' },
  chipTextActive: { color: '#fff' },
  countBtn: { borderWidth: 1, borderColor: '#90CAF9', width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  countActive: { backgroundColor: '#1976D2' },
  genBtn: { marginTop: 14, backgroundColor: '#0D47A1', borderRadius: 10, padding: 12, alignItems: 'center' },
  genText: { color: '#fff', fontWeight: '700' },
  result: { marginTop: 10, fontSize: 15, color: '#263238' },
});
