import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProfileStackParamList } from '../../../navigation/ProfileStack';
import {
  Check,
  CreditCard,
  Phone,
  User as UserIcon,
  Wallet,
} from '../../../theme/icons';
import {
  PaymentKind,
  usePayments,
} from './paymentStore';
import {
  BG,
  Field,
  PRIMARY,
  PrimaryButton,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

type Nav = NativeStackNavigationProp<ProfileStackParamList, 'PaymentForm'>;
type R = RouteProp<ProfileStackParamList, 'PaymentForm'>;

const KIND_OPTIONS: {
  kind: PaymentKind;
  label: string;
  icon: React.ComponentType<any>;
}[] = [
  { kind: 'visa', label: 'Visa', icon: CreditCard },
  { kind: 'mastercard', label: 'Mastercard', icon: CreditCard },
  { kind: 'momo', label: 'Mobile Money', icon: Wallet },
];

function digitsOnly(s: string, max: number) {
  return s.replace(/\D/g, '').slice(0, max);
}

export default function PaymentForm() {
  const nav = useNavigation<Nav>();
  const route = useRoute<R>();
  const { add, update, getById } = usePayments();

  const editingId = route.params?.id;
  const editing = useMemo(
    () => (editingId ? getById(editingId) : undefined),
    [editingId, getById],
  );

  const [kind, setKind] = useState<PaymentKind>(editing?.kind || 'visa');
  const [holder, setHolder] = useState(editing?.holder || '');
  const [number, setNumber] = useState('');
  const [last4, setLast4] = useState(editing?.last4 || '');
  const [isDefault, setIsDefault] = useState(!!editing?.default);

  const isMomo = kind === 'momo';

  const save = () => {
    const finalLast4 = isMomo
      ? digitsOnly(number, 8).slice(-4)
      : digitsOnly(number, 16).slice(-4) || last4;

    if (!holder.trim()) {
      Alert.alert('Erreur', 'Veuillez renseigner le titulaire.');
      return;
    }
    if (finalLast4.length !== 4) {
      Alert.alert('Erreur', isMomo ? 'Numéro invalide.' : 'Numéro de carte invalide.');
      return;
    }

    const type =
      kind === 'visa' ? 'Visa' : kind === 'mastercard' ? 'Mastercard' : 'Mobile Money';

    if (editing) {
      update(editing.id, {
        kind,
        type,
        last4: finalLast4,
        holder: holder.trim(),
        default: isDefault,
      });
    } else {
      add({ kind, type, last4: finalLast4, holder: holder.trim(), default: isDefault });
    }
    nav.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title={editing ? 'Modifier le moyen' : 'Nouveau moyen de paiement'} />

        <Text style={styles.sectionLabel}>Type</Text>
        <View style={styles.kindRow}>
          {KIND_OPTIONS.map((opt) => {
            const active = kind === opt.kind;
            const Icon = opt.icon;
            return (
              <Pressable
                key={opt.kind}
                onPress={() => setKind(opt.kind)}
                style={[styles.kindBtn, active && styles.kindBtnActive]}
              >
                <Icon size={18} color={active ? '#FFFFFF' : PRIMARY} />
                <Text style={[styles.kindTxt, active && styles.kindTxtActive]}>
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.form}>
          <Field
            value={holder}
            onChangeText={setHolder}
            placeholder="Nom du titulaire"
            icon={<UserIcon size={20} color={SECONDARY} />}
          />
          <Field
            value={number}
            onChangeText={(t) => setNumber(digitsOnly(t, isMomo ? 12 : 19))}
            placeholder={isMomo ? 'Numéro Mobile Money' : 'Numéro de carte (16 chiffres)'}
            keyboardType={isMomo ? 'phone-pad' : 'number-pad'}
            icon={
              isMomo ? (
                <Phone size={20} color={SECONDARY} />
              ) : (
                <CreditCard size={20} color={SECONDARY} />
              )
            }
          />

          <View style={styles.defaultRow}>
            <Text style={styles.defaultTxt}>Utiliser par défaut</Text>
            <Switch
              value={isDefault}
              onValueChange={setIsDefault}
              trackColor={{ false: '#D1D5DB', true: PRIMARY }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={{ flex: 1 }} />

        <PrimaryButton
          label={editing ? 'Enregistrer' : 'Ajouter le moyen'}
          onPress={save}
          icon={<Check size={16} color="#FFFFFF" />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  sectionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: SECONDARY,
    marginBottom: 8,
    marginLeft: 2,
  },
  kindRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  kindBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
  },
  kindBtnActive: {
    backgroundColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  kindTxt: { fontSize: 12, fontWeight: '600', color: PRIMARY },
  kindTxtActive: { color: '#FFFFFF' },

  form: { gap: 0 },
  defaultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  defaultTxt: { fontSize: 14, fontWeight: '500', color: TEXT },
});
