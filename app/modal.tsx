import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function ModalScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Modal</Text>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.link}>Go back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 20, fontWeight: '700', color: Colors.text, marginBottom: 16 },
  link: { color: Colors.primary, fontSize: 16, fontWeight: '600' },
});
