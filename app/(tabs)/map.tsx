import React, { useState } from 'react';
import {
  Dimensions,
  Image,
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
import { CATEGORIES, MOCK_EVENTS, Event } from '@/constants/MockData';

const { width, height } = Dimensions.get('window');
const MAP_HEIGHT = height * 0.6;

const PIN_COLORS: Record<string, string> = {
  Music: '#8B5FEF',
  Sport: '#10B981',
  Food: '#EF4444',
  Art: '#F59E0B',
  Tech: '#3B82F6',
};

const pct = (p: number, total: number) => (p / 100) * total;

const MAP_BLOCKS = [
  { top: 0.55, left: 0, w: 1, h: 0.45, bg: '#B8D4E8' },
  { top: 0.15, left: 0.2, w: 0.25, h: 0.2, bg: '#C8E6C9' },
  { top: 0.6, left: 0.55, w: 0.3, h: 0.18, bg: '#C8E6C9' },
  { top: 0.08, left: 0.05, w: 0.12, h: 0.1, bg: '#E8E8E0' },
  { top: 0.08, left: 0.6, w: 0.18, h: 0.12, bg: '#E8E8E0' },
  { top: 0.22, left: 0.5, w: 0.14, h: 0.1, bg: '#E8E8E0' },
  { top: 0.35, left: 0.05, w: 0.12, h: 0.14, bg: '#E8E8E0' },
  { top: 0.35, left: 0.68, w: 0.2, h: 0.12, bg: '#E8E8E0' },
  { top: 0.08, left: 0.8, w: 0.15, h: 0.1, bg: '#E8E8E0' },
];

const H_ROADS = [0.18, 0.32, 0.55];
const V_ROADS = [0.2, 0.5, 0.78];

export default function MapScreen() {
  const router = useRouter();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? MOCK_EVENTS
      : MOCK_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Mock Map */}
      <View style={styles.mapContainer}>
        {/* Background */}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#D4E4C8' }]} />

        {/* Water & parks */}
        {MAP_BLOCKS.map((b, i) => (
          <View
            key={i}
            style={{
              position: 'absolute',
              top: pct(b.top * 100, MAP_HEIGHT),
              left: pct(b.left * 100, width),
              width: pct(b.w * 100, width),
              height: pct(b.h * 100, MAP_HEIGHT),
              backgroundColor: b.bg,
              borderRadius: 4,
            }}
          />
        ))}

        {/* Horizontal roads */}
        {H_ROADS.map((frac, i) => (
          <View
            key={`h${i}`}
            style={{
              position: 'absolute',
              top: pct(frac * 100, MAP_HEIGHT),
              left: 0,
              right: 0,
              height: 3,
              backgroundColor: '#fff',
            }}
          />
        ))}

        {/* Vertical roads */}
        {V_ROADS.map((frac, i) => (
          <View
            key={`v${i}`}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: pct(frac * 100, width),
              width: 3,
              backgroundColor: '#fff',
            }}
          />
        ))}

        {/* Event Pins */}
        {filtered.map((event) => {
          const pinColor = PIN_COLORS[event.category] ?? Colors.primary;
          const isSelected = selectedEvent?.id === event.id;
          return (
            <TouchableOpacity
              key={event.id}
              style={{
                position: 'absolute',
                top: pct(event.mapY, MAP_HEIGHT) - (isSelected ? 22 : 17),
                left: pct(event.mapX, width) - (isSelected ? 22 : 17),
                alignItems: 'center',
                zIndex: isSelected ? 20 : 10,
              }}
              onPress={() => setSelectedEvent(isSelected ? null : event)}
            >
              <View
                style={[
                  styles.pinDot,
                  {
                    backgroundColor: pinColor,
                    width: isSelected ? 44 : 34,
                    height: isSelected ? 44 : 34,
                    borderRadius: isSelected ? 22 : 17,
                  },
                ]}
              >
                <Ionicons name="location" size={isSelected ? 22 : 16} color="#fff" />
              </View>
              {isSelected && (
                <View style={[styles.pinLabel, { backgroundColor: pinColor }]}>
                  <Text style={styles.pinLabelText} numberOfLines={1}>
                    {event.title.split(' ').slice(0, 3).join(' ')}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Category filter */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
            {['All', ...CATEGORIES.map((c) => c.name)].map((name) => {
              const cat = CATEGORIES.find((c) => c.name === name);
              const active = selectedCategory === name;
              return (
                <TouchableOpacity
                  key={name}
                  style={[
                    styles.filterPill,
                    active && { backgroundColor: cat?.color ?? Colors.primary, borderColor: 'transparent' },
                  ]}
                  onPress={() => {
                    setSelectedCategory(name);
                    setSelectedEvent(null);
                  }}
                >
                  <Text style={[styles.filterPillText, active && styles.filterPillTextActive]}>{name}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Bottom card */}
      {selectedEvent ? (
        <TouchableOpacity
          style={styles.eventCard}
          onPress={() =>
            router.push({ pathname: '/event-details', params: { id: selectedEvent.id } } as any)
          }
          activeOpacity={0.9}
        >
          <Image source={{ uri: selectedEvent.image }} style={styles.cardImage} />
          <View style={styles.cardContent}>
            <View style={[styles.catBadge, { backgroundColor: selectedEvent.categoryColor + '20' }]}>
              <Text style={[styles.catText, { color: selectedEvent.categoryColor }]}>
                {selectedEvent.category}
              </Text>
            </View>
            <Text style={styles.cardTitle} numberOfLines={2}>{selectedEvent.title}</Text>
            <View style={styles.cardRow}>
              <Ionicons name="calendar-outline" size={13} color={Colors.textSecondary} />
              <Text style={styles.cardMeta}>{selectedEvent.date}</Text>
            </View>
            <View style={styles.cardRow}>
              <Ionicons name="location-outline" size={13} color={Colors.textSecondary} />
              <Text style={styles.cardMeta} numberOfLines={1}>{selectedEvent.location}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
        </TouchableOpacity>
      ) : (
        <View style={styles.emptyCard}>
          <Ionicons name="map-outline" size={32} color={Colors.textLight} />
          <Text style={styles.emptyText}>Tap a pin to see event details</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  mapContainer: { height: MAP_HEIGHT, position: 'relative', overflow: 'hidden' },
  pinDot: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  pinLabel: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 4,
    maxWidth: 120,
  },
  pinLabelText: { fontSize: 11, color: '#fff', fontWeight: '600' },
  filterContainer: { position: 'absolute', top: 16, left: 0, right: 0 },
  filterScroll: { paddingHorizontal: 16, gap: 8 },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterPillText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  filterPillTextActive: { color: '#fff' },
  eventCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardImage: { width: 80, height: 80, borderRadius: 14, marginRight: 12 },
  cardContent: { flex: 1 },
  catBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 4,
  },
  catText: { fontSize: 11, fontWeight: '600' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: 4, lineHeight: 20 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  cardMeta: { fontSize: 12, color: Colors.textSecondary, flex: 1 },
  emptyCard: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  emptyText: { fontSize: 14, color: Colors.textLight },
});
