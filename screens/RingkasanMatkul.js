// screens/RingkasanMatkul.js
// Halaman Ringkasan Mata Kuliah menggunakan .map() pada array statis

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import matkulData from '../data/matkul';

export default function RingkasanMatkul() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Ringkasan Matkul</Text>

      <ScrollView contentContainerStyle={styles.listContainer}>
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {matkulData.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.matkulNama}>{item.nama}</Text>
            <Text style={styles.matkulDetail}>
              {item.kode} · {item.sks} SKS · {item.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f8',
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e4e8',
  },
  listContainer: {
    padding: 16,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
    color: '#1f2430',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e4e8',
  },
  matkulNama: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2430',
    marginBottom: 4,
  },
  matkulDetail: {
    fontSize: 13,
    color: '#6b7280',
  },
});
