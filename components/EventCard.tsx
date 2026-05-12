import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Event } from '@/constants/MockData';

type Props = {
  event: Event;
  landscape?: boolean;
};

export default function EventCard({ event, landscape = false }: Props) {
  const router = useRouter();

  const handlePress = () => {
    router.push({ pathname: '/event-details', params: { id: event.id } });
  };

  if (landscape) {
    return (
      <TouchableOpacity style={styles.landscapeCard} onPress={handlePress} activeOpacity={0.9}>
        <Image source={{ uri: event.image }} style={styles.landscapeImage} />
        <View style={styles.landscapeContent}>
          <View style={[styles.catBadge, { backgroundColor: event.categoryColor + '20' }]}>
            <Text style={[styles.catText, { color: event.categoryColor }]}>{event.category}</Text>
          </View>
          <Text style={styles.landscapeTitle} numberOfLines={2}>{event.title}</Text>
          <View style={styles.metaRow}>
            <Ionicons name="calendar-outline" size={12} color={Colors.textSecondary} />
            <Text style={styles.metaText} numberOfLines={1}>{event.date}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
            <Text style={styles.metaText} numberOfLines={1}>{event.location}</Text>
          </View>
          <View style={styles.attendeeRow}>
            {event.attendees.slice(0, 3).map((uri, i) => (
              <Image key={i} source={{ uri }} style={[styles.avatar, { marginLeft: i > 0 ? -8 : 0 }]} />
            ))}
            <Text style={styles.goingText}>+{event.attendeeCount} Going</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.9}>
      <View>
        <Image source={{ uri: event.image }} style={styles.cardImage} />
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>{event.dateShort}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <View style={[styles.catBadge, { backgroundColor: event.categoryColor + '20' }]}>
          <Text style={[styles.catText, { color: event.categoryColor }]}>{event.category}</Text>
        </View>
        <Text style={styles.cardTitle} numberOfLines={2}>{event.title}</Text>
        <View style={styles.attendeeRow}>
          {event.attendees.slice(0, 3).map((uri, i) => (
            <Image key={i} source={{ uri }} style={[styles.avatar, { marginLeft: i > 0 ? -8 : 0 }]} />
          ))}
          <Text style={styles.goingText}>+{event.attendeeCount} Going</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
          <Text style={styles.metaText} numberOfLines={1}>{event.location}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 130,
  },
  dateBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  dateText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  cardContent: {
    padding: 12,
  },
  catBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 6,
  },
  catText: {
    fontSize: 11,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
    lineHeight: 20,
  },
  attendeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#fff',
  },
  goingText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    flex: 1,
  },
  landscapeCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  landscapeImage: {
    width: 100,
    height: 110,
  },
  landscapeContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  landscapeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 20,
  },
});
