import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Explore Upcoming\nand Nearby Events',
    description:
      'Discover thousands of exciting events happening around you. Sports, music, food, art and more — all in one place.',
    icon: 'compass' as const,
    iconBg: '#EEF0FF',
  },
  {
    id: '2',
    title: 'We Have Modern\nEvents Calendar Feature',
    description:
      'Never miss an event with our smart calendar. Get reminders, save events, and plan your perfect weekend.',
    icon: 'calendar' as const,
    iconBg: '#FFF4EC',
  },
  {
    id: '3',
    title: 'Look Up Events\nor Activities Nearby on Map',
    description:
      'Use the interactive map to find events happening near your location right now. Adventure is just around the corner.',
    icon: 'map' as const,
    iconBg: '#ECFDF5',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const goToSignIn = () => router.replace('/sign-in');

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      goToSignIn();
    }
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipBtn} onPress={goToSignIn}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <View style={[styles.illustrationBox, { backgroundColor: item.iconBg }]}>
              <Ionicons name={item.icon} size={120} color={Colors.primary} />
            </View>
          </View>
        )}
      />

      <View style={styles.bottomSheet}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === currentIndex && styles.dotActive]} />
          ))}
        </View>

        <Text style={styles.slideTitle}>{SLIDES[currentIndex].title}</Text>
        <Text style={styles.slideDesc}>{SLIDES[currentIndex].description}</Text>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextBtnText}>
            {currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <Ionicons
            name={currentIndex === SLIDES.length - 1 ? 'checkmark' : 'arrow-forward'}
            size={18}
            color={Colors.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  skipBtn: {
    position: 'absolute',
    top: 52,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipText: { fontSize: 15, color: Colors.textSecondary, fontWeight: '600' },
  flatList: { flex: 1 },
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  illustrationBox: {
    width: 240,
    height: 240,
    borderRadius: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSheet: {
    backgroundColor: Colors.primary,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: 32,
    paddingBottom: 52,
  },
  dots: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: { width: 28, backgroundColor: '#fff', borderRadius: 4 },
  slideTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 12,
    lineHeight: 34,
  },
  slideDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.82)',
    lineHeight: 22,
    marginBottom: 32,
  },
  nextBtn: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  nextBtnText: { color: Colors.primary, fontWeight: '700', fontSize: 16 },
});
