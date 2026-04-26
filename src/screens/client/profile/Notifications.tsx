import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AlertCircle,
  Bell,
  MessageCircle,
  Sparkles,
} from '../../../theme/icons';
import {
  BG,
  CARD,
  PRIMARY,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

type Pref = { key: string; label: string; desc: string; icon: React.ReactNode };

const PREFS: Pref[] = [
  {
    key: 'rides',
    label: 'Notifications courses',
    desc: "Mises à jour de vos trajets en cours",
    icon: <Bell size={18} color={PRIMARY} />,
  },
  {
    key: 'promos',
    label: 'Promotions',
    desc: 'Offres et réductions exclusives',
    icon: <Sparkles size={18} color={PRIMARY} />,
  },
  {
    key: 'messages',
    label: 'Messages',
    desc: 'Messages de vos chauffeurs',
    icon: <MessageCircle size={18} color={PRIMARY} />,
  },
  {
    key: 'system',
    label: 'Alertes système',
    desc: 'Annonces importantes et mises à jour',
    icon: <AlertCircle size={18} color={PRIMARY} />,
  },
];

export default function Notifications() {
  const [state, setState] = useState<Record<string, boolean>>({
    rides: true,
    promos: false,
    messages: true,
    system: true,
  });

  const toggle = (key: string) =>
    setState((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Notifications" />

        <View style={styles.list}>
          {PREFS.map((p) => (
            <View key={p.key} style={styles.row}>
              <View style={styles.iconBox}>{p.icon}</View>
              <View style={styles.body}>
                <Text style={styles.label}>{p.label}</Text>
                <Text style={styles.desc} numberOfLines={2}>
                  {p.desc}
                </Text>
              </View>
              <Switch
                value={!!state[p.key]}
                onValueChange={() => toggle(p.key)}
                trackColor={{ false: '#D1D5DB', true: PRIMARY }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  list: { gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: CARD,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1 },
  label: { fontSize: 14, fontWeight: '600', color: TEXT },
  desc: { fontSize: 12, color: SECONDARY, marginTop: 2 },
});
