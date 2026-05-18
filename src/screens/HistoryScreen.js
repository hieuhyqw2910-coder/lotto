import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import NumberBall from '../components/NumberBall';
import { getDrawHistory } from '../services/lottoService';

export default function HistoryScreen() {
  const draws = getDrawHistory();

  return (
    <FlatList
      style={styles.container}
      data={draws}
      keyExtractor={(item) => String(item.round)}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>Kỳ #{item.round} - {item.date}</Text>
          <View style={styles.row}>{item.numbers.map((n) => <NumberBall key={n} number={n} />)}<NumberBall number={item.bonus} bonus /></View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F9FF', padding: 12 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 10 },
  title: { fontWeight: '600', marginBottom: 8, color: '#0D47A1' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
});
