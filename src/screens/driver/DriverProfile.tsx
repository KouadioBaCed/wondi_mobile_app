import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { colors, gradients } from '../../theme/colors';
import {
  Bell,
  Camera,
  Car,
  ChevronRight,
  CreditCard,
  LogOut,
  Phone,
  Settings,
  Shield,
  Star,
} from '../../theme/icons';

function getInitials(name?: string) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || '').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
}

export default function DriverProfile() {
  const { user, updateUser, logout } = useAuth();

  const pickPhoto = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission', "Autorisez l'accès aux photos pour continuer.");
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!res.canceled && res.assets[0]) {
      await updateUser({ photo: res.assets[0].uri });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        <View style={styles.profileBlock}>
          <Pressable onPress={pickPhoto} style={styles.avatarWrap}>
            {user?.photo ? (
              <Image source={{ uri: user.photo }} style={styles.avatar} />
            ) : (
              <LinearGradient
                colors={gradients.button}
                style={styles.avatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.avatarTxt}>{getInitials(user?.name)}</Text>
              </LinearGradient>
            )}
            <View style={styles.avatarCam}>
              <Camera size={12} color={colors.white} />
            </View>
          </Pressable>
          <Text style={styles.name}>{user?.name || 'Chauffeur'}</Text>
          <View style={styles.ratingRow}>
            <Star size={14} color={colors.warning} />
            <Text style={styles.rating}>4.8 · 124 courses</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations</Text>
          <Row icon={<Phone size={18} color={colors.primaryDeep} />} label="Téléphone" value={user?.phone || '—'} />
          <Row icon={<Car size={18} color={colors.primaryDeep} />} label="Véhicule" value={user?.vehicle || 'Non renseigné'} />
          <Row icon={<CreditCard size={18} color={colors.primaryDeep} />} label="Plaque" value={user?.licensePlate || 'Non renseignée'} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          <Row icon={<Bell size={18} color={colors.gray700} />} label="Notifications" action />
          <Row icon={<Shield size={18} color={colors.gray700} />} label="Confidentialité" action />
          <Row icon={<Settings size={18} color={colors.gray700} />} label="Préférences" action />
        </View>

        <Pressable onPress={logout} style={styles.logoutBtn}>
          <LogOut size={18} color={colors.danger} />
          <Text style={styles.logoutTxt}>Se déconnecter</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({
  icon,
  label,
  value,
  action,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  action?: boolean;
}) {
  return (
    <Pressable style={styles.row}>
      <View style={styles.rowIcon}>{icon}</View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        {value && <Text style={styles.rowValue}>{value}</Text>}
      </View>
      {action && <ChevronRight size={18} color={colors.gray400} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  headerTop: { paddingHorizontal: 16, paddingTop: 10 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },

  profileBlock: { alignItems: 'center', paddingVertical: 24 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: colors.white, fontWeight: '700', fontSize: 32 },
  avatarCam: {
    position: 'absolute', bottom: 0, right: 0,
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.primaryDeep,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: colors.white,
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.dark, marginTop: 12 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  rating: { fontSize: 13, color: colors.gray600, fontWeight: '600' },

  section: { marginTop: 16, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 13, color: colors.gray500, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  rowIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: '#F5F7FB',
    alignItems: 'center', justifyContent: 'center',
  },
  rowLabel: { fontSize: 14, fontWeight: '600', color: colors.dark },
  rowValue: { fontSize: 12, color: colors.gray500, marginTop: 2 },

  logoutBtn: {
    marginTop: 24, marginHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    paddingVertical: 14, borderRadius: 12,
    backgroundColor: '#FEECEC',
  },
  logoutTxt: { color: colors.danger, fontWeight: '700', fontSize: 14 },
});
