import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { MOCK_EVENTS } from '@/constants/MockData';
import FilterSheet from '@/components/FilterSheet';

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);

  const results = query.trim()
    ? MOCK_EVENTS.filter(
        (e) =>
          e.title.toLowerCase().includes(query.toLowerCase()) ||
          e.location.toLowerCase().includes(query.toLowerCase()) ||
          e.category.toLowerCase().includes(query.toLowerCase())
      )
    : MOCK_EVENTS;

  return (
    <SafeAreaView style={styles.safe}>
      <FilterSheet visible={filterVisible} onClose={() => setFilterVisible(false)} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={Colors.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events..."
            placeholderTextColor={Colors.textLight}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textLight} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
          <Ionicons name="options-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text style={styles.resultCount}>
        {results.length} {results.length === 1 ? 'result' : 'results'}
        {query ? ` for "${query}"` : ''}
      </Text>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.result}
            onPress={() => router.push({ pathname: '/event-details', params: { id: item.id } })}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item.image }} style={styles.thumb} />
            <View style={styles.resultContent}>
              <View style={[styles.catBadge, { backgroundColor: item.categoryColor + '20' }]}>
                <Text style={[styles.catText, { color: item.categoryColor }]}>{item.category}</Text>
              </View>
              <Text style={styles.resultTitle} numberOfLines={2}>{item.title}</Text>
              <View style={styles.metaRow}>
                <Ionicons name="time-outline" size={12} color={Colors.textSecondary} />
                <Text style={styles.metaText}>{item.date}</Text>
              </View>
              <View style={styles.metaRow}>
                <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
                <Text style={styles.metaText} numberOfLines={1}>{item.location}</Text>
              </View>
            </View>
            <View style={styles.priceBadge}>
              <Text style={styles.priceText}>
                {item.price === 0 ? 'FREE' : `$${item.price}`}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={52} color={Colors.textLight} />
            <Text style={styles.emptyTitle}>No events found</Text>
            <Text style={styles.emptyDesc}>Try different keywords or filters</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: { flex: 1, fontSize: 15, color: Colors.text },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultCount: {
    fontSize: 13,
    color: Colors.textSecondary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontWeight: '500',
  },
  list: { paddingHorizontal: 16 },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  thumb: { width: 80, height: 80, borderRadius: 12, marginRight: 12 },
  resultContent: { flex: 1 },
  catBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 4,
  },
  catText: { fontSize: 11, fontWeight: '600' },
  resultTitle: { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: 4, lineHeight: 20 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  metaText: { fontSize: 11, color: Colors.textSecondary, flex: 1 },
  priceBadge: {
    backgroundColor: Colors.primary + '15',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginLeft: 8,
  },
  priceText: { fontSize: 13, fontWeight: '700', color: Colors.primary },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  emptyDesc: { fontSize: 14, color: Colors.textSecondary },
});
