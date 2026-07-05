// screens/DaftarPertemuan.js
// Halaman Daftar Pertemuan menggunakan FlatList
// Mengimplementasikan: keyExtractor, ItemSeparatorComponent,
// ListHeaderComponent, ListEmptyComponent

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import pertemuanData from '../data/pertemuan';

function ItemPertemuan({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.itemDetail}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );
}

function ListHeader() {
  return (
    <View style={styles.headerBox}>
      <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      <Text style={styles.headerSubtitle}>
        Total {pertemuanData.length} pertemuan · Semester Ganjil
      </Text>
    </View>
  );
}

function ListEmpty() {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export default function DaftarPertemuan() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Daftar Pertemuan</Text>

      <FlatList
        data={pertemuanData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemPertemuan item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={styles.listContent}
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
  },
  headerBox: {
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2430',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e4e8',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2430',
    marginBottom: 4,
  },
  itemDetail: {
    fontSize: 13,
    color: '#6b7280',
  },
  separator: {
    height: 10,
  },
  emptyBox: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: '#9ca3af',
  },
});
