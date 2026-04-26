import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Briefcase,
  Check,
  Home,
  MapPin,
  Tag,
} from '../../../theme/icons';
import { ProfileStackParamList } from '../../../navigation/ProfileStack';
import {
  AddressKind,
  useAddresses,
} from './addressesStore';
import {
  BG,
  Field,
  PRIMARY,
  PrimaryButton,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

type Nav = NativeStackNavigationProp<ProfileStackParamList, 'AddressForm'>;
type R = RouteProp<ProfileStackParamList, 'AddressForm'>;

const KIND_OPTIONS: { kind: AddressKind; label: string; icon: React.ComponentType<any> }[] = [
  { kind: 'home', label: 'Maison', icon: Home },
  { kind: 'work', label: 'Bureau', icon: Briefcase },
  { kind: 'other', label: 'Autre', icon: MapPin },
];

export default function AddressForm() {
  const nav = useNavigation<Nav>();
  const route = useRoute<R>();
  const { add, update, getById } = useAddresses();

  const editingId = route.params?.id;
  const editing = useMemo(
    () => (editingId ? getById(editingId) : undefined),
    [editingId, getById],
  );

  const [kind, setKind] = useState<AddressKind>(editing?.kind || 'home');
  const [label, setLabel] = useState(editing?.label || 'Maison');
  const [address, setAddress] = useState(editing?.address || '');

  const pickKind = (k: AddressKind) => {
    setKind(k);
    if (k === 'home') setLabel('Maison');
    else if (k === 'work') setLabel('Bureau');
    else if (!editing) setLabel('');
  };

  const save = () => {
    if (!label.trim() || !address.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir le libellé et l’adresse.');
      return;
    }
    if (editing) {
      update(editing.id, { kind, label: label.trim(), address: address.trim() });
    } else {
      add({ kind, label: label.trim(), address: address.trim() });
    }
    nav.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title={editing ? "Modifier l'adresse" : 'Nouvelle adresse'} />

        <Text style={styles.sectionLabel}>Type d'adresse</Text>
        <View style={styles.kindRow}>
          {KIND_OPTIONS.map((opt) => {
            const active = kind === opt.kind;
            const Icon = opt.icon;
            return (
              <Pressable
                key={opt.kind}
                onPress={() => pickKind(opt.kind)}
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
            value={label}
            onChangeText={setLabel}
            placeholder="Libellé (ex: Maison, Bureau)"
            icon={<Tag size={20} color={SECONDARY} />}
          />
          <Field
            value={address}
            onChangeText={setAddress}
            placeholder="Adresse complète"
            icon={<MapPin size={20} color={SECONDARY} />}
            multiline
          />
        </View>

        <View style={{ flex: 1 }} />

        <PrimaryButton
          label={editing ? 'Enregistrer' : "Ajouter l'adresse"}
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
    gap: 10,
    marginBottom: 18,
  },
  kindBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  kindBtnActive: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  kindTxt: { fontSize: 13, fontWeight: '600', color: PRIMARY },
  kindTxtActive: { color: '#FFFFFF' },

  form: { gap: 0 },
});
