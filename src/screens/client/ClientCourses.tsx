import {
  Bike,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Filter,
  MapPin,
  Navigation,
  Star,
  XCircle,
} from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BG = '#FFFFFF';
const SURFACE = '#F8F7FE';
const TEXT = '#1F2937';
const SECONDARY = '#6B7280';
const MUTED = '#9CA3AF';
const PRIMARY = '#6C63FF';
const TINT = '#EEECFF';
const BORDER = '#F1F3F9';
const SUCCESS = '#22C55E';
const SUCCESS_BG = '#E6F9F0';
const DANGER = '#EF4444';
const DANGER_BG = '#FEECEC';
const INFO = '#06B6D4';
const INFO_BG = '#E6F9FB';

type RideStatus = 'ongoing' | 'completed' | 'cancelled';

type Ride = {
  id: string;
  from: string;
  to: string;
  date: string;
  price: number;
  status: RideStatus;
  rating?: number;
};

const RIDES: Ride[] = [
  { id: 'O042', from: 'Restaurant Le Festival', to: 'Adidogomé Sagbado', date: "Aujourd'hui · 14:30", price: 1500, status: 'ongoing' },
  { id: 'O041', from: 'Pharmacie Centrale', to: 'Avenue de la Paix', date: 'Hier · 18:12', price: 2000, status: 'completed', rating: 5 },
  { id: 'O040', from: 'Marché Hédzranawoé', to: 'Adidogomé', date: '21 avr. · 09:45', price: 2500, status: 'completed', rating: 4 },
  { id: 'O039', from: 'Agoè', to: 'Lomé Centre', date: '20 avr. · 17:20', price: 1800, status: 'cancelled' },
];

type Tab = 'all' | 'ongoing' | 'completed' | 'cancelled';

const TABS: { key: Tab; label: string }[] = [
  { key: 'all', label: 'Toutes' },
  { key: 'ongoing', label: 'En cours' },
  { key: 'completed', label: 'Terminées' },
  { key: 'cancelled', label: 'Annulées' },
];

function statusMeta(s: RideStatus) {
  if (s === 'ongoing')
    return { label: 'En cours', color: INFO, bg: INFO_BG, Icon: Clock };
  if (s === 'completed')
    return { label: 'Terminée', color: SUCCESS, bg: SUCCESS_BG, Icon: CheckCircle2 };
  return { label: 'Annulée', color: DANGER, bg: DANGER_BG, Icon: XCircle };
}

export default function ClientCourses() {
  const [tab, setTab] = useState<Tab>('all');

  const filtered = useMemo(
    () => (tab === 'all' ? RIDES : RIDES.filter((r) => r.status === tab)),
    [tab],
  );

  const completed = RIDES.filter((r) => r.status === 'completed');
  const avgRating =
    completed.reduce((acc, r) => acc + (r.rating || 0), 0) /
    Math.max(completed.length, 1);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Mes courses</Text>
          <Text style={styles.sub}>{RIDES.length} courses au total</Text>
        </View>
        <Pressable style={styles.iconBtn}>
          <Filter size={18} color={TEXT} strokeWidth={2} />
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: TINT }]}>
            <Bike size={18} color={PRIMARY} strokeWidth={2} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statValue}>{RIDES.length}</Text>
            <Text style={styles.statLabel}>Courses totales</Text>
          </View>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#FFF4E5' }]}>
            <Star size={18} color="#F59E0B" fill="#F59E0B" strokeWidth={2} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statValue}>{avgRating.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Note moyenne</Text>
          </View>
        </View>
      </View>

      <View style={styles.tabsRow}>
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              style={styles.tab}
            >
              <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>
                {t.label}
              </Text>
              {active && <View style={styles.tabIndicator} />}
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Bike size={28} color={PRIMARY} strokeWidth={2} />
            </View>
            <Text style={styles.emptyTitle}>Aucune course</Text>
            <Text style={styles.emptyDesc}>
              Vos courses apparaîtront ici après réservation.
            </Text>
          </View>
        ) : (
          filtered.map((r) => {
            const meta = statusMeta(r.status);
            return (
              <Pressable key={r.id} style={styles.card}>
                <View style={styles.cardHead}>
                  <View style={styles.vehicleBox}>
                    <Bike size={20} color={PRIMARY} strokeWidth={2} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={[styles.statusPill, { backgroundColor: meta.bg }]}>
                      <meta.Icon size={11} color={meta.color} strokeWidth={2.5} />
                      <Text style={[styles.statusTxt, { color: meta.color }]}>
                        {meta.label}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.price}>
                    {r.price.toLocaleString('fr-FR')} F
                  </Text>
                </View>

                <View style={styles.route}>
                  <View style={styles.routeRow}>
                    <View style={[styles.routeIcon, { backgroundColor: TINT }]}>
                      <MapPin size={12} color={PRIMARY} strokeWidth={2.2} />
                    </View>
                    <Text style={styles.routeTxt} numberOfLines={1}>
                      {r.from}
                    </Text>
                  </View>
                  <View style={styles.routeLine} />
                  <View style={styles.routeRow}>
                    <View style={[styles.routeIcon, { backgroundColor: INFO_BG }]}>
                      <Navigation size={12} color={INFO} strokeWidth={2.2} />
                    </View>
                    <Text style={styles.routeTxt} numberOfLines={1}>
                      {r.to}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardFoot}>
                  <View style={styles.metaItem}>
                    <Calendar size={12} color={SECONDARY} strokeWidth={2} />
                    <Text style={styles.metaTxt}>{r.date}</Text>
                  </View>
                  {r.rating ? (
                    <View style={styles.metaItem}>
                      <Star size={12} color="#F59E0B" fill="#F59E0B" strokeWidth={2} />
                      <Text style={styles.metaTxt}>{r.rating.toFixed(1)}</Text>
                    </View>
                  ) : (
                    <View style={styles.detailLink}>
                      <Text style={styles.detailTxt}>Détails</Text>
                      <ChevronRight size={12} color={PRIMARY} strokeWidth={2.2} />
                    </View>
                  )}
                </View>
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 12,
  },
  title: { fontSize: 22, fontWeight: '700', color: TEXT },
  sub: { fontSize: 12, color: SECONDARY, marginTop: 2 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: BG,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: BORDER,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: { fontSize: 16, fontWeight: '700', color: TEXT },
  statLabel: { fontSize: 11, color: SECONDARY, marginTop: 1, fontWeight: '500' },

  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    position: 'relative',
  },
  tabTxt: { fontSize: 13, fontWeight: '500', color: MUTED },
  tabTxtActive: { color: PRIMARY, fontWeight: '700' },
  tabIndicator: {
    position: 'absolute',
    bottom: -1,
    left: 16,
    right: 16,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: PRIMARY,
  },

  list: { paddingHorizontal: 20, paddingBottom: 16, gap: 10 },
  card: {
    backgroundColor: BG,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    gap: 10,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  vehicleBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: TINT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusTxt: { fontSize: 11, fontWeight: '700' },
  price: { fontSize: 15, fontWeight: '700', color: PRIMARY },

  route: {
    backgroundColor: SURFACE,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 6,
  },
  routeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  routeIcon: {
    width: 22,
    height: 22,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeLine: {
    width: 1,
    height: 8,
    backgroundColor: '#D1D5DB',
    marginLeft: 10,
  },
  routeTxt: { flex: 1, fontSize: 12, color: TEXT, fontWeight: '500' },

  cardFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaTxt: { fontSize: 11, color: SECONDARY, fontWeight: '500' },
  detailLink: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  detailTxt: { fontSize: 11, color: PRIMARY, fontWeight: '600' },

  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: TINT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: { fontSize: 15, fontWeight: '700', color: TEXT },
  emptyDesc: {
    fontSize: 12,
    color: SECONDARY,
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
