import {
  Briefcase,
  Coffee,
  Dumbbell,
  GraduationCap,
  Heart,
  Home,
  MapPin,
  Plus,
  ShoppingCart,
  Tag,
  Utensils,
  X,
  type LucideIcon,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { Field } from './profile/_shared';

type Favorite = {
  id: string;
  label: string;
  address: string;
  Icon: LucideIcon;
};

const ICON_CHOICES: { key: string; Icon: LucideIcon }[] = [
  { key: 'home', Icon: Home },
  { key: 'briefcase', Icon: Briefcase },
  { key: 'school', Icon: GraduationCap },
  { key: 'shop', Icon: ShoppingCart },
  { key: 'coffee', Icon: Coffee },
  { key: 'food', Icon: Utensils },
  { key: 'gym', Icon: Dumbbell },
  { key: 'pin', Icon: MapPin },
];

const INITIAL: Favorite[] = [
  { id: '1', label: 'Maison', address: 'Adidogomé Sagbado, Lomé', Icon: Home },
  { id: '2', label: 'Bureau', address: 'Avenue de la Paix, Lomé', Icon: Briefcase },
  { id: '3', label: 'École des enfants', address: 'Lycée Tokoin', Icon: GraduationCap },
  { id: '4', label: 'Supermarché', address: 'Leader Price, Agoè', Icon: ShoppingCart },
];

export default function ClientFavorites() {
  const [items, setItems] = useState<Favorite[]>(INITIAL);
  const [modalOpen, setModalOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [address, setAddress] = useState('');
  const [iconKey, setIconKey] = useState(ICON_CHOICES[0].key);

  const openModal = () => {
    setLabel('');
    setAddress('');
    setIconKey(ICON_CHOICES[0].key);
    setModalOpen(true);
  };

  const saveFavorite = () => {
    if (!label.trim() || !address.trim()) {
      Alert.alert('Erreur', 'Veuillez renseigner un nom et une adresse.');
      return;
    }
    const chosen = ICON_CHOICES.find((c) => c.key === iconKey) || ICON_CHOICES[0];
    setItems((prev) => [
      ...prev,
      {
        id: Date.now().toString(36),
        label: label.trim(),
        address: address.trim(),
        Icon: chosen.Icon,
      },
    ]);
    setModalOpen(false);
  };

  const removeFavorite = (id: string) =>
    setItems((prev) => prev.filter((f) => f.id !== id));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Favoris</Text>
          <Text style={styles.sub}>Vos lieux préférés</Text>
        </View>
        <Pressable style={styles.addBtn} onPress={openModal}>
          <Plus size={20} color={colors.white} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {items.map((f) => (
          <Pressable key={f.id} style={styles.card}>
            <View style={styles.icon}>
              <f.Icon size={22} color={colors.primaryDeep} strokeWidth={2} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>{f.label}</Text>
              <View style={styles.addrRow}>
                <MapPin size={12} color={colors.gray500} />
                <Text style={styles.addr} numberOfLines={1}>
                  {f.address}
                </Text>
              </View>
            </View>
            <Pressable hitSlop={8} onPress={() => removeFavorite(f.id)}>
              <Heart size={20} color={colors.teal} fill={colors.teal} />
            </Pressable>
          </Pressable>
        ))}
        {items.length === 0 && (
          <View style={styles.empty}>
            <Heart size={32} color={colors.gray400} />
            <Text style={styles.emptyTxt}>Aucun favori</Text>
            <Text style={styles.emptyDesc}>
              Ajoutez vos lieux préférés pour commander plus vite.
            </Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={modalOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setModalOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setModalOpen(false)} />
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Nouveau favori</Text>
            <Pressable onPress={() => setModalOpen(false)} hitSlop={8}>
              <X size={20} color={colors.gray600} />
            </Pressable>
          </View>

          <Text style={styles.fieldLabel}>Icône</Text>
          <View style={styles.iconPicker}>
            {ICON_CHOICES.map((c) => {
              const active = iconKey === c.key;
              return (
                <Pressable
                  key={c.key}
                  onPress={() => setIconKey(c.key)}
                  style={[styles.iconOpt, active && styles.iconOptActive]}
                >
                  <c.Icon
                    size={20}
                    color={active ? colors.white : colors.primaryDeep}
                    strokeWidth={2}
                  />
                </Pressable>
              );
            })}
          </View>

          <View style={styles.formFields}>
            <Field
              value={label}
              onChangeText={setLabel}
              placeholder="Nom (Maison, Bureau, Gym…)"
              icon={<Tag size={20} color={colors.gray500} strokeWidth={2} />}
            />
            <Field
              value={address}
              onChangeText={setAddress}
              placeholder="Adresse complète"
              icon={<MapPin size={20} color={colors.gray500} strokeWidth={2} />}
            />
          </View>

          <Pressable
            onPress={saveFavorite}
            style={({ pressed }) => [styles.submit, pressed && { opacity: 0.9 }]}
          >
            <Plus size={16} color={colors.white} />
            <Text style={styles.submitTxt}>Ajouter le favori</Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: { fontSize: 24, fontWeight: '700', color: colors.dark },
  sub: { fontSize: 13, color: colors.gray500, marginTop: 2 },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryDeep,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EEECFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 15, fontWeight: '700', color: colors.dark },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  addr: { flex: 1, fontSize: 12, color: colors.gray500 },

  empty: {
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyTxt: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '700',
    color: colors.gray700,
  },
  emptyDesc: {
    marginTop: 4,
    fontSize: 13,
    color: colors.gray500,
    textAlign: 'center',
    paddingHorizontal: 40,
  },

  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.gray200,
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sheetTitle: { fontSize: 17, fontWeight: '700', color: colors.dark },

  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray500,
    marginBottom: 6,
    marginTop: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  iconPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  iconOpt: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEECFF',
  },
  iconOptActive: {
    backgroundColor: colors.primaryDeep,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  formFields: { marginTop: 8 },

  submit: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.primaryDeep,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  submitTxt: { color: colors.white, fontSize: 15, fontWeight: '700' },
});
