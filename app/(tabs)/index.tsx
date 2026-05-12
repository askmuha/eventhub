import React, { useState } from 'react';
import {
  FlatList,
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
import { useApp } from '@/context/AppContext';
import EventCard from '@/components/EventCard';
import SideMenu from '@/components/SideMenu';
import FilterSheet from '@/components/FilterSheet';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useApp();
  const [menuVisible, setMenuVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents =
    selectedCategory === 'All'
      ? MOCK_EVENTS
      : MOCK_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <SafeAreaView style={styles.safe}>
      <SideMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
      <FilterSheet visible={filterVisible} onClose={() => setFilterVisible(false)} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={() => setMenuVisible(true)}>
            <Ionicons name="menu" size={24} color={Colors.text} />
          </TouchableOpacity>

          <View style={styles.locationBlock}>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={13} color={Colors.primary} />
              <Text style={styles.locationLabel}>Current Location</Text>
            </View>
            <Text style={styles.locationCity}>Astana, KZ</Text>
          </View>

          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => router.push('/notifications')}
          >
            <Ionicons name="notifications-outline" size={24} color={Colors.text} />
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <TouchableOpacity style={styles.searchBar} onPress={() => router.push('/search')}>
            <Ionicons name="search-outline" size={18} color={Colors.textLight} />
            <Text style={styles.searchPlaceholder}>Search events...</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
            <Ionicons name="options-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {['All', ...CATEGORIES.map((c) => c.name)].map((name, i) => {
            const cat = CATEGORIES.find((c) => c.name === name);
            const active = selectedCategory === name;
            return (
              <TouchableOpacity
                key={name}
                style={[
                  styles.catPill,
                  active && { backgroundColor: cat?.color ?? Colors.primary },
                ]}
                onPress={() => setSelectedCategory(name)}
              >
                <Text style={[styles.catPillText, active && styles.catPillTextActive]}>
                  {name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Upcoming Events */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity onPress={() => router.push('/events')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredEvents.slice(0, 5)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <EventCard event={item} />}
        />

        {/* Invite Banner */}
        <TouchableOpacity style={styles.inviteBanner} onPress={() => router.push('/invite')}>
          <View>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
          </View>
          <View style={styles.inviteBtn}>
            <Text style={styles.inviteBtnText}>INVITE</Text>
            <Ionicons name="arrow-forward" size={14} color={Colors.primary} />
          </View>
        </TouchableOpacity>

        {/* Nearby You */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <TouchableOpacity onPress={() => router.push('/events')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.vList}>
          {filteredEvents.slice(0, 4).map((event) => (
            <EventCard key={event.id} event={event} landscape />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  scroll: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationBlock: { alignItems: 'center' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationLabel: { fontSize: 12, color: Colors.textSecondary },
  locationCity: { fontSize: 15, fontWeight: '700', color: Colors.text },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
    borderWidth: 1.5,
    borderColor: Colors.surface,
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginTop: 8,
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchPlaceholder: { fontSize: 14, color: Colors.textLight },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categories: { paddingHorizontal: 20, gap: 10, marginBottom: 20 },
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
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  seeAll: { fontSize: 14, color: Colors.primary, fontWeight: '600' },
  hList: { paddingHorizontal: 20, marginBottom: 20 },
  inviteBanner: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: Colors.primary + '12',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.primary + '25',
  },
  inviteTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 2 },
  inviteSubtitle: { fontSize: 13, color: Colors.primary, fontWeight: '600' },
  inviteBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  inviteBtnText: { fontSize: 13, fontWeight: '700', color: Colors.primary },
  vList: { paddingHorizontal: 20 },
  fab: {
    position: 'absolute',
    bottom: 84,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
});
