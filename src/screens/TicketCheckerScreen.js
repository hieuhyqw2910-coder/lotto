import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { getLatestDraw } from '../services/lottoService';
import { checkTicket } from '../utils/lottoUtils';
import WarningText from '../components/WarningText';

export default function TicketCheckerScreen() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const onCheck = () => {
    const nums = input.split(',').map((x) => Number(x.trim())).filter((n) => !Number.isNaN(n));
    if (nums.length !== 6) {
      setResult({ result: 'Vui lòng nhập đúng 6 số, cách nhau bằng dấu phẩy.' });
      return;
    }

    const uniqueNums = [...new Set(nums)].filter((n) => n >= 1 && n <= 45).sort((a, b) => a - b);
    if (uniqueNums.length !== 6) {
      setResult({ result: 'Số không hợp lệ hoặc bị trùng. Mỗi bộ cần 6 số khác nhau từ 1-45.' });
      return;
    }

    setResult(checkTicket(uniqueNums, getLatestDraw()));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.label}>Nhập 6 số (ví dụ: 1, 5, 9, 20, 31, 45)</Text>
      <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="1, 2, 3, 4, 5, 6" keyboardType="numbers-and-punctuation" />
      <Pressable style={styles.btn} onPress={onCheck}><Text style={styles.btnText}>Kiểm tra vé</Text></Pressable>
      {result && <View style={styles.resultBox}><Text style={styles.result}>Kết quả: {result.result}</Text>{result.matchCount >= 0 && <Text>Trùng {result.matchCount} số</Text>}</View>}
      <WarningText />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  label: { color: '#0D47A1', fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#BBDEFB', borderRadius: 8, padding: 10, backgroundColor: '#FAFCFF' },
  btn: { marginTop: 12, backgroundColor: '#1976D2', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  resultBox: { marginTop: 14, padding: 12, backgroundColor: '#E3F2FD', borderRadius: 8 },
  result: { fontSize: 16, fontWeight: '700', color: '#0D47A1' },
});
