import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const deuxCam = require('../../../../assets/offres/deux_cam.png');

const BG = '#F0EFFF';
const CARD = '#FFFFFF';
const PRIMARY = '#7B6FE8';
const PRIMARY_LIGHT = '#9B8DF5';
const TEXT_DARK = '#2D2D2D';
const TEXT_GRAY = '#6B7280';
const DIVIDER = '#EDEBFB';

type Props = {
  formula?: string;
  completed?: number;
  total?: number;
  onViewHistory?: () => void;
};

export default function MySubscription({
  formula = '50 Courses / Mois',
  completed = 12,
  total = 50,
  onViewHistory,
}: Props) {
  const nav = useNavigation();
  const remaining = Math.max(total - completed, 0);

  const handleHistory = () => {
    if (onViewHistory) onViewHistory();
    else Alert.alert('Historique', 'Ouverture de l’historique des courses.');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <LinearGradient
        colors={[PRIMARY, PRIMARY_LIGHT]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerInner}>
          <Pressable
            onPress={() => nav.goBack()}
            style={styles.backBtn}
            hitSlop={8}
          >
            <ArrowLeft size={20} color="#FFFFFF" strokeWidth={2.2} />
          </Pressable>
          <Text style={styles.headerTitle}>Mes Abonnements</Text>
          <View style={styles.backBtn} />
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.formulaTxt}>
            Formule Actuelle : <Text style={styles.formulaStrong}>{formula}</Text>
          </Text>

          <LinearGradient
            colors={['#06B6D4', '#22D3EE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.banner}
          >
            <Image source={deuxCam} style={styles.bannerImg} resizeMode="contain" />
          </LinearGradient>

          <View style={styles.stats}>
            <StatCol value={completed} main="Courses" sub="Réalisées" />
            <View style={styles.divider} />
            <StatCol value={total} main="Courses" sub={'dans\nAbonnement'} />
            <View style={styles.divider} />
            <StatCol value={remaining} main="Courses" sub="Restantes" />
          </View>
        </View>

        <View style={{ flex: 1 }} />

        <Pressable
          onPress={handleHistory}
          style={({ pressed }) => [styles.btnWrap, pressed && { opacity: 0.92 }]}
        >
          <LinearGradient
            colors={[PRIMARY, PRIMARY_LIGHT]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.btn}
          >
            <Text style={styles.btnTxt}>Voir l'Historique</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function StatCol({
  value,
  main,
  sub,
}: {
  value: number;
  main: string;
  sub: string;
}) {
  return (
    <View style={styles.statCol}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statMain}>{main}</Text>
      <Text style={styles.statSub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },

  header: {
    paddingBottom: 90,
  },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 20,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },

  content: {
    flex: 1,
    paddingBottom: 12,
    marginTop: -46,
  },

  card: {
    backgroundColor: CARD,
    borderRadius: 20,
    padding: 14,
  },
  formulaTxt: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
    color: TEXT_GRAY,
    marginBottom: 14,
  },
  formulaStrong: { fontWeight: '700', color: TEXT_DARK },

  banner: {
    height: 110,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bannerImg: {
    width: '80%',
    height: '90%',
  },

  stats: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginTop: 16,
    paddingVertical: 4,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  statValue: {
    fontSize: 42,
    fontWeight: '800',
    color: '#06B6D4',
    lineHeight: 46,
  },
  statMain: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_DARK,
    textAlign: 'center',
  },
  statSub: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '400',
    color: TEXT_DARK,
    textAlign: 'center',
    lineHeight: 16,
  },
  divider: {
    width: 1,
    backgroundColor: DIVIDER,
    marginVertical: 6,
  },

  btnWrap: {
    marginHorizontal: 16,
    borderRadius: 14,
    shadowColor: PRIMARY,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  btn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnTxt: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
