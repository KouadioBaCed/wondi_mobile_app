import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProfileStackParamList } from '../../../navigation/ProfileStack';
import {
  Briefcase,
  Edit,
  Home,
  MapPin,
  Plus,
  Trash,
} from '../../../theme/icons';
import { useAddresses } from './addressesStore';
import {
  BG,
  CARD,
  PRIMARY,
  PrimaryButton,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

type Nav = NativeStackNavigationProp<ProfileStackParamList>;

export default function Addresses() {
  const nav = useNavigation<Nav>();
  const { items, remove } = useAddresses();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Mes adresses" />

        {items.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <MapPin size={28} color={PRIMARY} />
            </View>
            <Text style={styles.emptyTitle}>Aucune adresse</Text>
            <Text style={styles.emptyDesc}>
              Ajoutez vos adresses pour commander plus rapidement.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {items.map((a) => {
              const Icon = a.kind === 'home' ? Home : a.kind === 'work' ? Briefcase : MapPin;
              return (
                <View key={a.id} style={styles.card}>
                  <View style={styles.iconBox}>
                    <Icon size={18} color={PRIMARY} />
                  </View>
                  <View style={styles.cardBody}>
                    <Text style={styles.cardLabel}>{a.label}</Text>
                    <Text style={styles.cardAddress} numberOfLines={2}>
                      {a.address}
                    </Text>
                  </View>
                  <View style={styles.actions}>
                    <Pressable
                      hitSlop={6}
                      style={styles.actionBtn}
                      onPress={() => nav.navigate('AddressForm', { id: a.id })}
                    >
                      <Edit size={16} color={SECONDARY} />
                    </Pressable>
                    <Pressable
                      hitSlop={6}
                      style={styles.actionBtn}
                      onPress={() => remove(a.id)}
                    >
                      <Trash size={16} color="#EF4444" />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <View style={{ flex: 1 }} />

        <PrimaryButton
          label="Ajouter une adresse"
          onPress={() => nav.navigate('AddressForm')}
          icon={<Plus size={16} color="#FFFFFF" />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  list: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: CARD,
    borderRadius: 14,
    padding: 12,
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
  cardBody: { flex: 1 },
  cardLabel: { fontSize: 14, fontWeight: '600', color: TEXT },
  cardAddress: { fontSize: 12, color: SECONDARY, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 4 },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },

  empty: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: TEXT },
  emptyDesc: {
    fontSize: 13,
    color: SECONDARY,
    marginTop: 6,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
