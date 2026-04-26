import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell,
  Bike,
  Clock,
  Gift,
  Heart,
  MapPin,
  Navigation,
  ShoppingBag,
  Users,
  Wallet,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';

const BG = '#FFFFFF';
const SURFACE = '#F8F7FE';
const TEXT = '#1F2937';
const SECONDARY = '#6B7280';
const MUTED = '#9CA3AF';
const PRIMARY = '#6C63FF';
const TINT = '#EEECFF';
const BORDER = '#F1F3F9';

type RecentRide = {
  id: string;
  from: string;
  to: string;
  date: string;
  price: number;
};

const RECENT: RecentRide[] = [
  { id: '1', from: 'Restaurant Le Festival', to: 'Adidogomé', date: 'Il y a 2h', price: 1500 },
  { id: '2', from: 'Pharmacie Centrale', to: 'Avenue de la Paix', date: 'Hier', price: 2000 },
];

function getInitials(name?: string) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || '').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
}

export default function ClientHome() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  const firstName = user?.name?.split(' ')[0] || 'Utilisateur';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Bonjour,</Text>
            <Text style={styles.name}>{firstName} 👋</Text>
          </View>
          <Pressable style={styles.bellBtn}>
            <Bell size={18} color={TEXT} strokeWidth={1.8} />
            <View style={styles.bellDot} />
          </Pressable>
          <Pressable style={styles.avatarWrap}>
            {user?.photo ? (
              <Image source={{ uri: user.photo }} style={styles.avatar} />
            ) : (
              <LinearGradient
                colors={['#6C63FF', '#8E7CFF']}
                style={styles.avatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.avatarTxt}>{getInitials(user?.name)}</Text>
              </LinearGradient>
            )}
          </Pressable>
        </View>

        <View style={styles.searchWrap}>
          <MapPin size={16} color={PRIMARY} strokeWidth={2} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Rechercher une destination"
            placeholderTextColor={MUTED}
            style={styles.searchInput}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsScroll}
        >
          <StatCard Icon={ShoppingBag} color={PRIMARY} label="Courses" value="24" />
          <StatCard Icon={Clock} color="#06B6D4" label="À venir" value="2" />
          <StatCard Icon={Heart} color="#06B6D4" label="Favoris" value="8" />
          <StatCard Icon={Wallet} color="#22C55E" label="Dépenses" value="14k" />
        </ScrollView>

        <SectionHeader title="Commander une course" />
        <View style={styles.bookCard}>
          <View style={styles.bookRow}>
            <View style={[styles.bookIcon, { backgroundColor: TINT }]}>
              <MapPin size={14} color={PRIMARY} strokeWidth={2} />
            </View>
            <TextInput
              value={pickup}
              onChangeText={setPickup}
              placeholder="Point de départ"
              placeholderTextColor={MUTED}
              style={styles.bookInput}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.bookRow}>
            <View style={[styles.bookIcon, { backgroundColor: '#E6F9FB' }]}>
              <Navigation size={14} color="#06B6D4" strokeWidth={2} />
            </View>
            <TextInput
              value={dropoff}
              onChangeText={setDropoff}
              placeholder="Destination"
              placeholderTextColor={MUTED}
              style={styles.bookInput}
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.bookBtnWrap,
              pressed && { opacity: 0.9 },
            ]}
          >
            <LinearGradient
              colors={['#6C63FF', '#8E7CFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.bookBtn}
            >
              <Navigation size={16} color="#FFFFFF" strokeWidth={2.2} />
              <Text style={styles.bookBtnTxt}>Réserver</Text>
            </LinearGradient>
          </Pressable>
        </View>

        <SectionHeader title="Courses récentes" action="Tout voir" />
        <View style={styles.ridesList}>
          {RECENT.map((r) => (
            <Pressable key={r.id} style={styles.rideCard}>
              <View style={styles.rideIconBox}>
                <Bike size={18} color={PRIMARY} strokeWidth={2} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rideTitle} numberOfLines={1}>
                  {r.from} → {r.to}
                </Text>
                <View style={styles.rideMeta}>
                  <Clock size={11} color={SECONDARY} strokeWidth={2} />
                  <Text style={styles.rideDate}>{r.date}</Text>
                </View>
              </View>
              <Text style={styles.ridePrice}>
                {r.price.toLocaleString('fr-FR')} F
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={{ flex: 1 }} />

        <LinearGradient
          colors={['#F1EFFF', '#E6F9FB']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.referCard}
        >
          <View style={styles.referIllu}>
            <View style={[styles.referUser, styles.referUserBack]}>
              <Users size={18} color="#FFFFFF" strokeWidth={2} />
            </View>
            <View style={styles.referGift}>
              <Gift size={18} color="#FFFFFF" strokeWidth={2} />
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.referTitle}>Invitez un ami</Text>
            <Text style={styles.referDesc} numberOfLines={2}>
              Gagnez 2 000 FCFA pour chaque ami qui rejoint.
            </Text>
          </View>
          <Pressable>
            <LinearGradient
              colors={['#6C63FF', '#8E7CFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.referBtn}
            >
              <Text style={styles.referBtnTxt}>Inviter</Text>
            </LinearGradient>
          </Pressable>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
}

function StatCard({
  Icon,
  color,
  label,
  value,
}: {
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  color: string;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: `${color}1A` }]}>
        <Icon size={16} color={color} strokeWidth={2} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <Pressable>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingBottom: 10 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 10,
  },
  hello: { color: SECONDARY, fontSize: 12 },
  name: { color: TEXT, fontSize: 20, fontWeight: '700', marginTop: 1 },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: BG,
  },
  avatarWrap: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTxt: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: SURFACE,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 2,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 9,
    fontSize: 13,
    color: TEXT,
    fontWeight: '500',
  },

  statsScroll: {
    paddingHorizontal: 20,
    gap: 10,
    paddingVertical: 2,
  },
  statCard: {
    backgroundColor: BG,
    borderRadius: 14,
    padding: 10,
    width: 110,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  statIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  statValue: { fontSize: 16, fontWeight: '700', color: TEXT },
  statLabel: { fontSize: 11, color: SECONDARY, marginTop: 1, fontWeight: '500' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 8,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: TEXT },
  sectionAction: { color: PRIMARY, fontSize: 12, fontWeight: '600' },

  bookCard: {
    backgroundColor: BG,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  bookRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bookIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookInput: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 13,
    color: TEXT,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginLeft: 40,
    marginVertical: 2,
  },
  bookBtnWrap: {
    marginTop: 8,
    borderRadius: 12,
    shadowColor: PRIMARY,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  bookBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  bookBtnTxt: { color: '#FFFFFF', fontWeight: '700', fontSize: 14, letterSpacing: 0.3 },

  ridesList: { gap: 8, paddingHorizontal: 20 },
  rideCard: {
    backgroundColor: BG,
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: BORDER,
  },
  rideIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: TINT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rideTitle: { fontSize: 13, fontWeight: '600', color: TEXT },
  rideMeta: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  rideDate: { fontSize: 11, color: SECONDARY },
  ridePrice: { fontSize: 13, fontWeight: '700', color: PRIMARY },

  referCard: {
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  referIllu: { width: 48, height: 48, position: 'relative' },
  referUser: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: PRIMARY,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  referUserBack: { top: 0, left: 0 },
  referGift: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    bottom: 0,
    right: 0,
    backgroundColor: '#06B6D4',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  referTitle: { fontSize: 13, fontWeight: '700', color: TEXT },
  referDesc: { fontSize: 11, color: SECONDARY, marginTop: 2, lineHeight: 15 },
  referBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  referBtnTxt: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
