import React, { useState } from 'react';
import {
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
import { MOCK_NOTIFICATIONS, MOCK_USERS } from '@/constants/MockData';

type NotifItem = typeof MOCK_NOTIFICATIONS[0] & { dismissed?: boolean };

export default function NotificationsScreen() {
  const router = useRouter();
  const [items, setItems] = useState<NotifItem[]>(MOCK_NOTIFICATIONS);

  const dismiss = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  const accept = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  const ICON_MAP: Record<string, { name: string; color: string; bg: string }> = {
    invite: { name: 'mail', color: Colors.primary, bg: Colors.primary + '15' },
    follow: { name: 'person-add', color: Colors.success, bg: Colors.success + '15' },
    info: { name: 'information-circle', color: Colors.art, bg: Colors.art + '15' },
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity onPress={() => setItems([])}>
          <Text style={styles.clearAll}>Clear all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {items.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="notifications-off-outline" size={52} color={Colors.textLight} />
            </View>
            <Text style={styles.emptyTitle}>No Notifications</Text>
            <Text style={styles.emptyDesc}>You're all caught up! Check back later.</Text>
          </View>
        ) : (
          items.map((item) => {
            const icon = ICON_MAP[item.type] ?? ICON_MAP.info;
            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardLeft}>
                  <TouchableOpacity
                    onPress={() => {
                      const idx = MOCK_USERS.findIndex((u) => u.name === item.user.name);
                      if (idx >= 0) router.push({ pathname: '/other-profile', params: { id: MOCK_USERS[idx].id } });
                    }}
                  >
                  <View style={styles.avatarWrapper}>
                    <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
                    <View style={[styles.typeIcon, { backgroundColor: icon.bg }]}>
                      <Ionicons name={icon.name as any} size={12} color={icon.color} />
                    </View>
                  </View>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.message}>
                    <Text style={styles.userName}>{item.user.name} </Text>
                    {item.message}
                  </Text>
                  <Text style={styles.time}>{item.time}</Text>
                  {item.hasActions && (
                    <View style={styles.actions}>
                      <TouchableOpacity
                        style={styles.acceptBtn}
                        onPress={() => accept(item.id)}
                      >
                        <Text style={styles.acceptText}>Accept</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.rejectBtn}
                        onPress={() => dismiss(item.id)}
                      >
                        <Text style={styles.rejectText}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
                {!item.hasActions && (
                  <TouchableOpacity onPress={() => dismiss(item.id)}>
                    <Ionicons name="close" size={18} color={Colors.textLight} />
                  </TouchableOpacity>
                )}
              </View>
            );
          })
        )}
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
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: { fontSize: 18, fontWeight: '800', color: Colors.text },
  clearAll: { fontSize: 13, color: Colors.error, fontWeight: '600' },
  list: { padding: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    gap: 12,
  },
  cardLeft: {},
  avatarWrapper: { position: 'relative' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  typeIcon: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  cardContent: { flex: 1 },
  message: { fontSize: 14, color: Colors.text, lineHeight: 20, marginBottom: 4 },
  userName: { fontWeight: '700' },
  time: { fontSize: 12, color: Colors.textLight },
  actions: { flexDirection: 'row', gap: 8, marginTop: 10 },
  acceptBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  acceptText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  rejectBtn: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  rejectText: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
  empty: { alignItems: 'center', paddingTop: 100, gap: 16 },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: Colors.text },
  emptyDesc: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', maxWidth: 240 },
});
