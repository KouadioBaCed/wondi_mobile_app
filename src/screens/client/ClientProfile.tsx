import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { ProfileStackParamList } from '../../navigation/ProfileStack';
import {
  Bell,
  Camera,
  ChevronRight,
  CreditCard,
  Info,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  User as UserIcon,
} from '../../theme/icons';

const TEXT = '#1F2937';
const SECONDARY = '#6B7280';
const PRIMARY = '#6C63FF';
const BG = '#F5F7FB';

function getInitials(name?: string) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || '').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
}

type ProfileNav = NativeStackNavigationProp<ProfileStackParamList>;

export default function ClientProfile() {
  const { user, updateUser, logout } = useAuth();
  const nav = useNavigation<ProfileNav>();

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
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        <Pressable
          onPress={pickPhoto}
          style={({ pressed }) => [
            styles.profileCardWrap,
            pressed && styles.profileCardPressed,
          ]}
        >
          <LinearGradient
            colors={['#FFFFFF', '#F9FAFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileCard}
          >
            <View style={styles.avatarWrap}>
              {user?.photo ? (
                <Image source={{ uri: user.photo }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                  {user?.name ? (
                    <Text style={styles.avatarTxt}>{getInitials(user.name)}</Text>
                  ) : (
                    <UserIcon size={44} color="#9CA3AF" />
                  )}
                </View>
              )}
              <View style={styles.avatarCam}>
                <Camera size={18} color="#FFFFFF" />
              </View>
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.name} numberOfLines={1}>
                {user?.name || 'Utilisateur'}
              </Text>
              <View style={styles.phoneRow}>
                <Phone size={14} color={SECONDARY} />
                <Text style={styles.phone} numberOfLines={1}>
                  {user?.phone || '—'}
                </Text>
              </View>
              <View style={styles.badge}>
                <Star size={16} color={PRIMARY} />
                <Text style={styles.badgeTxt}>Client fidèle</Text>
              </View>
            </View>
          </LinearGradient>
        </Pressable>

        <Text style={styles.sectionTitle}>Mes informations</Text>

        <View style={styles.list}>
          <OptionRow
            icon={<UserIcon size={18} color={PRIMARY} />}
            label="Informations personnelles"
            sub="Nom, téléphone, email"
            onPress={() => nav.navigate('PersonalInfo')}
          />
          <OptionRow
            icon={<MapPin size={18} color={PRIMARY} />}
            label="Mes adresses"
            sub="Gérer vos adresses enregistrées"
            onPress={() => nav.navigate('Addresses')}
          />
          <OptionRow
            icon={<CreditCard size={18} color={PRIMARY} />}
            label="Moyens de paiement"
            sub="Cartes et paiements enregistrés"
            onPress={() => nav.navigate('Payment')}
          />
          <OptionRow
            icon={<Bell size={18} color={PRIMARY} />}
            label="Notifications"
            sub="Préférences de notifications"
            onPress={() => nav.navigate('Notifications')}
          />
          <OptionRow
            icon={<Lock size={18} color={PRIMARY} />}
            label="Sécurité du compte"
            sub="Mot de passe et protection"
            onPress={() => nav.navigate('Security')}
          />
        </View>

        <Text style={styles.sectionTitle}>Autres</Text>

        <View style={[styles.list]}>
          <OptionRow
            icon={<MessageCircle size={18} color={PRIMARY} />}
            label="Aide & support"
            sub="Assistance, FAQ, contact"
            onPress={() => nav.navigate('Support')}
          />
          <OptionRow
            icon={<Info size={18} color={PRIMARY} />}
            label="À propos de l'application"
            sub="Version et informations légales"
            onPress={() => nav.navigate('About')}
          />
        </View>

        <Pressable onPress={logout} style={styles.logoutBtn}>
          <LogOut size={16} color="#EF4444" />
          <Text style={styles.logoutTxt}>Se déconnecter</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function OptionRow({
  icon,
  label,
  sub,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  sub?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.row}
      android_ripple={{ color: 'transparent' }}
    >
      {icon}
      <View style={styles.rowTextWrap}>
        <Text style={styles.rowLabel}>{label}</Text>
        {sub && <Text style={styles.rowSub}>{sub}</Text>}
      </View>
      <ChevronRight size={16} color="#9CA3AF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  header: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 28,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT,
    textAlign: 'center',
  },

  profileCardWrap: {
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  profileCardPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderRadius: 16,
    paddingVertical: 16,
    paddingLeft: 24,
    paddingRight: 16,
    gap: 16,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatarPlaceholder: {
    backgroundColor: '#E5E7EB',
  },
  avatarTxt: { color: '#4B5563', fontWeight: '700', fontSize: 30 },
  avatarCam: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  profileInfo: { gap: 6, flexShrink: 1 },
  name: { fontSize: 22, fontWeight: '700', color: TEXT },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  phone: { fontSize: 16, color: SECONDARY },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginTop: 6,
  },
  badgeTxt: { fontSize: 15, fontWeight: '400', color: PRIMARY },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: TEXT,
    marginTop: 10,
    marginBottom: 6,
    marginLeft: 4,
  },
  list: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  rowTextWrap: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT,
  },
  rowSub: {
    fontSize: 11,
    color: SECONDARY,
    marginTop: 1,
  },

  logoutBtn: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#FEECEC',
  },
  logoutTxt: { color: '#EF4444', fontWeight: '700', fontSize: 14 },
});
