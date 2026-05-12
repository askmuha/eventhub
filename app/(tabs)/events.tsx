import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { CATEGORIES, MOCK_EVENTS } from '@/constants/MockData';
import EventCard from '@/components/EventCard';
import FilterSheet from '@/components/FilterSheet';

export default function EventsScreen() {
  const router = useRouter();
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? MOCK_EVENTS
      : MOCK_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <SafeAreaView style={styles.safe}>
      <FilterSheet visible={filterVisible} onClose={() => setFilterVisible(false)} />

      <View style={styles.header}>
        <Text style={styles.title}>All Events</Text>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
          <Ionicons name="options-outline" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {['All', ...CATEGORIES.map((c) => c.name)].map((name) => {
          const cat = CATEGORIES.find((c) => c.name === name);
          const active = selectedCategory === name;
          return (
            <TouchableOpacity
              key={name}
              style={[styles.catPill, active && { backgroundColor: cat?.color ?? Colors.primary }]}
              onPress={() => setSelectedCategory(name)}
            >
              <Text style={[styles.catPillText, active && styles.catPillTextActive]}>{name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        <Text style={styles.count}>{filtered.length} Events Found</Text>
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} landscape />
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: { fontSize: 22, fontWeight: '800', color: Colors.text },
  filterBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categories: { paddingHorizontal: 20, gap: 10, paddingBottom: 12 },
  catPill: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catPillText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  catPillTextActive: { color: '#fff' },
  list: { paddingHorizontal: 20 },
  count: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 12,
  },
});
