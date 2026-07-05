// App.js
// Entry point aplikasi - navigasi tab sederhana antar 3 halaman
// (map, FlatList, SectionList) tanpa dependency navigasi tambahan

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RingkasanMatkul from './screens/RingkasanMatkul';
import DaftarPertemuan from './screens/DaftarPertemuan';
import JadwalMingguan from './screens/JadwalMingguan';

const TABS = [
  { key: 'ringkasan', label: 'Ringkasan' },
  { key: 'pertemuan', label: 'Pertemuan' },
  { key: 'jadwal', label: 'Jadwal' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan');

  const renderScreen = () => {
    switch (activeTab) {
      case 'ringkasan':
        return <RingkasanMatkul />;
      case 'pertemuan':
        return <DaftarPertemuan />;
      case 'jadwal':
        return <JadwalMingguan />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.screenContainer}>{renderScreen()}</View>

      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.key && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  screenContainer: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e2e4e8',
    backgroundColor: '#ffffff',
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabItemActive: {
    borderTopWidth: 2,
    borderTopColor: '#1f2430',
  },
  tabLabel: {
    fontSize: 13,
    color: '#9ca3af',
    fontWeight: '600',
  },
  tabLabelActive: {
    color: '#1f2430',
  },
});
