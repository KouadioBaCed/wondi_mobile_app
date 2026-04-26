import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SimpleLineChart from '../../components/SimpleLineChart';
import { useAuth } from '../../context/AuthContext';
import { colors, gradients } from '../../theme/colors';
import {
  Bell,
  Clock,
  DollarSign,
  MapPin,
  Package,
  Star,
  TrendingUp,
} from '../../theme/icons';

const screenWidth = Dimensions.get('window').width;

function getInitials(name?: string) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || '').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
}

export default function DriverHome() {
  const { user } = useAuth();
  const [online, setOnline] = useState(false);

  const firstName = user?.name?.split(' ')[0] || 'Chauffeur';

  const chartLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const chartData = [8500, 12000, 9600, 14200, 11800, 16400, 13500];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Bonjour,</Text>
            <Text style={styles.name}>{firstName} 👋</Text>
          </View>
          <Pressable style={styles.bellBtn}>
            <Bell size={20} color={colors.primaryDeep} />
            <View style={styles.bellDot} />
          </Pressable>
          <View style={styles.avatarWrap}>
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
          </View>
        </View>

        <View
          style={[
            styles.statusCard,
            { backgroundColor: online ? colors.successLight : '#FEECEC' },
          ]}
        >
          <View
            style={[
              styles.statusDot,
              { backgroundColor: online ? colors.success : colors.danger },
            ]}
          />
          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.statusTitle,
                { color: online ? colors.success : colors.danger },
              ]}
            >
              {online ? 'En ligne' : 'Hors ligne'}
            </Text>
            <Text style={styles.statusSub}>
              {online ? 'Prêt à recevoir des courses' : 'Activez pour recevoir des courses'}
            </Text>
          </View>
          <Switch
            value={online}
            onValueChange={setOnline}
            trackColor={{ false: colors.gray300, true: colors.success }}
            thumbColor={colors.white}
          />
        </View>

        <View style={styles.grid}>
          <StatCard icon={<Package size={18} color={colors.primaryDeep} />} label="Courses" value="24" tint="#EEECFF" />
          <StatCard icon={<Clock size={18} color={colors.teal} />} label="Aujourd'hui" value="8" tint="#E6F9FB" />
          <StatCard icon={<DollarSign size={18} color={colors.success} />} label="Revenus" value="14 200" suffix="FCFA" tint={colors.successLight} />
          <StatCard icon={<Star size={18} color={colors.warning} />} label="Note" value="4.8" suffix="/ 5" tint="#FEF3C7" />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Prochaine course</Text>
        </View>

        <View style={styles.nextCard}>
          <View style={styles.nextRow}>
            <View style={styles.dotGreen} />
            <View style={{ flex: 1 }}>
              <Text style={styles.nextLabel}>Récupérer</Text>
              <Text style={styles.nextAddr}>Marché de Hédzranawoé</Text>
            </View>
          </View>
          <View style={styles.connector} />
          <View style={styles.nextRow}>
            <View style={styles.dotRed} />
            <View style={{ flex: 1 }}>
              <Text style={styles.nextLabel}>Livrer</Text>
              <Text style={styles.nextAddr}>Adidogomé Sagbado</Text>
            </View>
          </View>

          <View style={styles.nextMeta}>
            <View style={styles.metaItem}>
              <MapPin size={12} color={colors.gray500} />
              <Text style={styles.metaTxt}>4.2 km</Text>
            </View>
            <View style={styles.metaItem}>
              <Clock size={12} color={colors.gray500} />
              <Text style={styles.metaTxt}>12 min</Text>
            </View>
            <View style={styles.pricePill}>
              <Text style={styles.priceTxt}>2 500 FCFA</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable style={[styles.actionBtn, styles.refuseBtn]}>
              <Text style={styles.refuseTxt}>Refuser</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.9 }]}>
              <LinearGradient
                colors={gradients.button}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.acceptBtn}
              >
                <Text style={styles.acceptTxt}>Accepter</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Revenus cette semaine</Text>
          <View style={styles.trendPill}>
            <TrendingUp size={12} color={colors.success} />
            <Text style={styles.trendTxt}>+18%</Text>
          </View>
        </View>

        <View style={styles.chartCard}>
          <SimpleLineChart
            data={chartData}
            labels={chartLabels}
            width={screenWidth - 64}
            height={180}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({
  icon,
  label,
  value,
  suffix,
  tint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
  tint: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: tint }]}>{icon}</View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {suffix && <Text style={styles.statSuffix}>{suffix}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  hello: { color: colors.gray500, fontSize: 13 },
  name: { color: colors.dark, fontSize: 22, fontWeight: '700' },
  bellBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center', justifyContent: 'center',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute', top: 10, right: 12,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: colors.danger,
  },
  avatarWrap: { width: 44, height: 44, borderRadius: 22, overflow: 'hidden' },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: colors.white, fontWeight: '700', fontSize: 15 },

  statusCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 12,
  },
  statusDot: { width: 14, height: 14, borderRadius: 7 },
  statusTitle: { fontSize: 16, fontWeight: '700' },
  statusSub: { fontSize: 12, color: colors.gray600, marginTop: 2 },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 8,
  },
  statCard: {
    width: (screenWidth - 32 - 8) / 2,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 4,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statIcon: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 10,
  },
  statValue: { fontSize: 22, fontWeight: '700', color: colors.dark },
  statLabel: { fontSize: 12, fontWeight: '600', color: colors.gray700, marginTop: 2 },
  statSuffix: { fontSize: 11, color: colors.gray500, marginTop: 1 },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 10,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.dark },

  nextCard: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 2 },
  nextLabel: { fontSize: 11, color: colors.gray500 },
  nextAddr: { fontSize: 14, fontWeight: '600', color: colors.dark, marginTop: 2 },
  connector: { width: 2, height: 14, backgroundColor: colors.gray200, marginLeft: 4, marginVertical: 4 },
  dotGreen: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success },
  dotRed: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.danger },
  nextMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaTxt: { fontSize: 12, color: colors.gray500 },
  pricePill: {
    marginLeft: 'auto',
    backgroundColor: '#EEECFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  priceTxt: { fontSize: 12, fontWeight: '700', color: colors.primaryDeep },

  actionsRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  actionBtn: { flex: 1, borderRadius: 10, overflow: 'hidden' },
  refuseBtn: {
    backgroundColor: colors.gray200,
    paddingVertical: 14,
    alignItems: 'center',
  },
  refuseTxt: { color: colors.gray700, fontWeight: '700', fontSize: 14 },
  acceptBtn: { paddingVertical: 14, alignItems: 'center' },
  acceptTxt: { color: colors.white, fontWeight: '700', fontSize: 14 },

  trendPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.successLight,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999,
  },
  trendTxt: { fontSize: 12, fontWeight: '700', color: colors.success },

  chartCard: {
    marginHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
});
