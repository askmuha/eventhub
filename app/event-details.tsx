import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { MOCK_EVENTS } from '@/constants/MockData';

const { width } = Dimensions.get('window');

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [bookmarked, setBookmarked] = useState(false);
  const [following, setFollowing] = useState(false);

  const event = MOCK_EVENTS.find((e) => e.id === id) ?? MOCK_EVENTS[0];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: event.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />

          {/* Top buttons */}
          <View style={styles.topButtons}>
            <TouchableOpacity style={styles.circleBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={20} color={Colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.circleBtn} onPress={() => setBookmarked(!bookmarked)}>
              <Ionicons
                name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={bookmarked ? Colors.primary : Colors.text}
              />
            </TouchableOpacity>
          </View>

          {/* Category badge */}
          <View style={[styles.heroCatBadge, { backgroundColor: event.categoryColor }]}>
            <Text style={styles.heroCatText}>{event.category}</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Attendees row */}
          <View style={styles.attendeeRow}>
            <View style={styles.avatars}>
              {event.attendees.map((uri, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => router.push({ pathname: '/other-profile', params: { id: String(i + 1) } })}
                >
                  <Image source={{ uri }} style={[styles.avatar, { marginLeft: i > 0 ? -10 : 0 }]} />
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.goingText}>+{event.attendeeCount} Going</Text>
            <TouchableOpacity
              style={styles.inviteBtn}
              onPress={() => router.push('/invite')}
            >
              <Ionicons name="person-add-outline" size={14} color="#fff" />
              <Text style={styles.inviteBtnText}>Invite</Text>
            </TouchableOpacity>
          </View>

          {/* Title */}
          <Text style={styles.title}>{event.title}</Text>

          {/* Date */}
          <View style={styles.infoRow}>
            <View style={[styles.infoIcon, { backgroundColor: Colors.primary + '15' }]}>
              <Ionicons name="calendar" size={20} color={Colors.primary} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>{event.date}</Text>
              <Text style={styles.infoSub}>{event.time}</Text>
            </View>
          </View>

          {/* Location */}
          <View style={styles.infoRow}>
            <View style={[styles.infoIcon, { backgroundColor: Colors.error + '15' }]}>
              <Ionicons name="location" size={20} color={Colors.error} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>{event.location}</Text>
              <Text style={styles.infoSub}>View on map</Text>
            </View>
          </View>

          {/* Organizer */}
          <View style={styles.infoRow}>
            <Image source={{ uri: event.organizer.avatar }} style={styles.organizerAvatar} />
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>{event.organizer.name}</Text>
              <Text style={styles.infoSub}>Organizer</Text>
            </View>
            <TouchableOpacity
              style={[styles.followBtn, following && styles.followBtnActive]}
              onPress={() => setFollowing(!following)}
            >
              <Text style={[styles.followBtnText, following && styles.followBtnTextActive]}>
                {following ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* About */}
          <Text style={styles.sectionTitle}>About Event</Text>
          <Text style={styles.about}>{event.about}</Text>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Buy Ticket Button */}
      <View style={styles.footer}>
        <View style={styles.priceBlock}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>
            {event.price === 0 ? 'FREE' : `$${event.price}`}
          </Text>
        </View>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyBtnText}>
            {event.price === 0 ? 'REGISTER FREE' : `BUY TICKET  $${event.price}`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  heroContainer: { width, height: 300, position: 'relative' },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  topButtons: {
    position: 'absolute',
    top: 52,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  heroCatBadge: {
    position: 'absolute',
    bottom: 16,
    left: 20,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  heroCatText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  content: { padding: 20 },
  attendeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 4,
  },
  avatars: { flexDirection: 'row' },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fff',
  },
  goingText: { flex: 1, fontSize: 13, color: Colors.textSecondary, marginLeft: 8, fontWeight: '600' },
  inviteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  inviteBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  title: { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 20, lineHeight: 32 },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
  },
  infoIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: { flex: 1 },
  infoLabel: { fontSize: 15, fontWeight: '700', color: Colors.text },
  infoSub: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  organizerAvatar: { width: 46, height: 46, borderRadius: 12 },
  followBtn: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  followBtnActive: { backgroundColor: Colors.primary },
  followBtnText: { fontSize: 13, color: Colors.primary, fontWeight: '700' },
  followBtnTextActive: { color: '#fff' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.text, marginBottom: 10 },
  about: { fontSize: 14, color: Colors.textSecondary, lineHeight: 24 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 32,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 16,
  },
  priceBlock: {},
  priceLabel: { fontSize: 12, color: Colors.textSecondary },
  price: { fontSize: 20, fontWeight: '800', color: Colors.primary },
  buyBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buyBtnText: { color: '#fff', fontWeight: '700', fontSize: 15, letterSpacing: 0.5 },
});
