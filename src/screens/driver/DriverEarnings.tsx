import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SimpleBarChart from '../../components/SimpleBarChart';
import SimpleLineChart from '../../components/SimpleLineChart';
import { colors } from '../../theme/colors';
import { Clock, DollarSign, Package, TrendingUp } from '../../theme/icons';

const screenWidth = Dimensions.get('window').width;

export default function DriverEarnings() {
  const weekLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const weekData = [8500, 12000, 9600, 14200, 11800, 16400, 13500];

  const monthLabels = ['S1', 'S2', 'S3', 'S4'];
  const monthData = [58400, 72300, 65800, 84500];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Revenus</Text>
          <Text style={styles.sub}>Suivi de vos gains</Text>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total ce mois</Text>
          <Text style={styles.totalValue}>281 000 FCFA</Text>
          <View style={styles.trendRow}>
            <View style={styles.trendPill}>
              <TrendingUp size={12} color={colors.success} />
              <Text style={styles.trendTxt}>+22%</Text>
            </View>
            <Text style={styles.trendSub}>vs mois dernier</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <MiniStat icon={<Package size={16} color={colors.primaryDeep} />} label="Courses" value="124" />
          <MiniStat icon={<Clock size={16} color={colors.teal} />} label="Heures" value="62h" />
          <MiniStat icon={<DollarSign size={16} color={colors.success} />} label="Moyenne" value="2 265" />
        </View>

        <Text style={styles.chartTitle}>Cette semaine</Text>
        <View style={styles.chartCard}>
          <SimpleLineChart data={weekData} labels={weekLabels} width={screenWidth - 56} height={180} />
        </View>

        <Text style={styles.chartTitle}>Ce mois (par semaine)</Text>
        <View style={styles.chartCard}>
          <SimpleBarChart data={monthData} labels={monthLabels} width={screenWidth - 56} height={200} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MiniStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <View style={styles.mini}>
      <View style={styles.miniIcon}>{icon}</View>
      <Text style={styles.miniValue}>{value}</Text>
      <Text style={styles.miniLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.dark },
  sub: { fontSize: 13, color: colors.gray500, marginTop: 2 },

  totalCard: {
    marginHorizontal: 16,
    backgroundColor: colors.primaryDeep,
    borderRadius: 14,
    padding: 18,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  totalLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600' },
  totalValue: { color: colors.white, fontSize: 32, fontWeight: '800', marginTop: 6 },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  trendPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.successLight,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999,
  },
  trendTxt: { fontSize: 12, fontWeight: '700', color: colors.success },
  trendSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12 },

  statsRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginTop: 14 },
  mini: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  miniIcon: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: '#F5F7FB',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 6,
  },
  miniValue: { fontSize: 18, fontWeight: '700', color: colors.dark },
  miniLabel: { fontSize: 11, color: colors.gray500, fontWeight: '600' },

  chartTitle: { fontSize: 14, fontWeight: '700', color: colors.dark, paddingHorizontal: 16, marginTop: 20, marginBottom: 10 },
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
