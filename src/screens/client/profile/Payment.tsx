import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProfileStackParamList } from '../../../navigation/ProfileStack';
import {
  CheckCircle2,
  CreditCard,
  Edit,
  Plus,
  Trash,
  Wallet,
} from '../../../theme/icons';
import { usePayments } from './paymentStore';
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

export default function Payment() {
  const nav = useNavigation<Nav>();
  const { items, remove, setDefault } = usePayments();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Moyens de paiement" />

        {items.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <CreditCard size={28} color={PRIMARY} />
            </View>
            <Text style={styles.emptyTitle}>Aucun moyen de paiement</Text>
            <Text style={styles.emptyDesc}>
              Ajoutez une carte ou un compte Mobile Money pour payer vos courses.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {items.map((m) => (
              <Pressable
                key={m.id}
                onLongPress={() => setDefault(m.id)}
                style={styles.card}
              >
                <View style={styles.iconBox}>
                  {m.kind === 'momo' ? (
                    <Wallet size={20} color={PRIMARY} />
                  ) : (
                    <CreditCard size={20} color={PRIMARY} />
                  )}
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.cardTitleRow}>
                    <Text style={styles.cardType}>{m.type}</Text>
                    {m.default && (
                      <View style={styles.defaultTag}>
                        <CheckCircle2 size={11} color={PRIMARY} />
                        <Text style={styles.defaultTxt}>Par défaut</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.cardNumber}>•••• •••• •••• {m.last4}</Text>
                </View>
                <View style={styles.actions}>
                  <Pressable
                    hitSlop={6}
                    style={styles.actionBtn}
                    onPress={() => nav.navigate('PaymentForm', { id: m.id })}
                  >
                    <Edit size={16} color={SECONDARY} />
                  </Pressable>
                  <Pressable
                    hitSlop={6}
                    style={styles.actionBtn}
                    onPress={() => remove(m.id)}
                  >
                    <Trash size={16} color="#EF4444" />
                  </Pressable>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        <View style={{ flex: 1 }} />

        <PrimaryButton
          label="Ajouter un moyen de paiement"
          onPress={() => nav.navigate('PaymentForm')}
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
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { flex: 1 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardType: { fontSize: 14, fontWeight: '600', color: TEXT },
  defaultTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
  },
  defaultTxt: { fontSize: 10, fontWeight: '600', color: PRIMARY },
  cardNumber: { fontSize: 13, color: SECONDARY, marginTop: 3, letterSpacing: 1 },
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
