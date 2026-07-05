// screens/JadwalMingguan.js
// Halaman Jadwal per Hari menggunakan SectionList
// Header seksi (nama hari) dibuat berbeda secara visual dari item biasa

import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import jadwalData from '../data/jadwal';

function ItemJadwal({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.matkulNama}>{item.matkul}</Text>
      <Text style={styles.matkulDetail}>
        {item.ruang} · {item.jam}
      </Text>
    </View>
  );
}

function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );
}

export default function JadwalMingguan() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Jadwal Mingguan</Text>

      <SectionList
        sections={jadwalData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemJadwal item={item} />}
        renderSectionHeader={({ section }) => (
          <SectionHeader section={section} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={() => (
          <Text style={styles.listLabel}>Jadwal Kuliah Mingguan</Text>
        )}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />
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
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  listLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2430',
    marginBottom: 10,
  },
  sectionHeader: {
    backgroundColor: '#1f2430',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionHeaderText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e4e8',
  },
  matkulNama: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2430',
    marginBottom: 4,
  },
  matkulDetail: {
    fontSize: 13,
    color: '#6b7280',
  },
  separator: {
    height: 8,
  },
});
