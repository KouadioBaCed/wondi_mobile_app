import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  Settings,
} from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { OffersStackParamList } from '../../navigation/OffersStack';

type Nav = NativeStackNavigationProp<OffersStackParamList>;

const sousOne = require('../../../assets/offres/sou_one.png');
const sousTwo = require('../../../assets/offres/sou_two.png');

const BG = '#FFFFFF';
const SURFACE = '#F8F7FE';
const TEXT = '#1F2937';
const SECONDARY = '#6B7280';
const MUTED = '#9CA3AF';
const PRIMARY = '#6C63FF';
const INFO = '#06B6D4';
const SUCCESS = '#22C55E';
const BORDER = '#F1F3F9';

const COMPLETED = 8;
const REMAINING = 12;
const SUBS_USED = 20;
const SUBS_TOTAL = 20;

export default function ClientOffers() {
  const { user } = useAuth();
  const nav = useNavigation<Nav>();
  const firstName = user?.name?.split(' ')[0] || 'Utilisateur';
  const subsPct = Math.round((SUBS_USED / SUBS_TOTAL) * 100);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Bonjour,</Text>
            <Text style={styles.name}>{firstName} 👋</Text>
          </View>
          <Pressable style={styles.iconBtn}>
            <Settings size={18} color={TEXT} strokeWidth={2} />
          </Pressable>
        </View>

        <View style={styles.actionsCol}>
          <Pressable
            onPress={() => nav.navigate('MySubscription')}
            style={({ pressed }) => [pressed && { opacity: 0.92 }]}
          >
            <LinearGradient
              colors={['#6C63FF', '#8E7CFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.bigCard, styles.bigCardShadowPurple]}
            >
              <View style={styles.bigCardIcon}>
                <Image source={sousOne} style={styles.bigCardImg} resizeMode="contain" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bigCardTitle}>Souscrire à une offre</Text>
                <Text style={styles.bigCardSub}>
                  Choisir une formule de livraison
                </Text>
              </View>
            </LinearGradient>
          </Pressable>

          <Pressable
            onPress={() => nav.navigate('ChooseOffer')}
            style={({ pressed }) => [pressed && { opacity: 0.92 }]}
          >
            <LinearGradient
              colors={['#3B82F6', '#06B6D4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.bigCard, styles.bigCardShadowBlue]}
            >
              <View style={styles.bigCardIcon}>
                <Image source={sousTwo} style={styles.bigCardImg} resizeMode="contain" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bigCardTitle}>Faire une course</Text>
                <Text style={styles.bigCardSub}>Envoyer un colis maintenant</Text>
              </View>
            </LinearGradient>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Mes statistiques</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#E6F9F0' }]}>
              <CheckCircle2 size={16} color={SUCCESS} strokeWidth={2} />
            </View>
            <Text style={styles.statValue}>{COMPLETED}</Text>
            <Text style={styles.statLabel}>Réalisées</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#E6F9FB' }]}>
              <Clock size={16} color={INFO} strokeWidth={2} />
            </View>
            <Text style={styles.statValue}>{REMAINING}</Text>
            <Text style={styles.statLabel}>Restantes</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#EEECFF' }]}>
              <BadgeCheck size={16} color={PRIMARY} strokeWidth={2} />
            </View>
            <Text style={styles.statValue}>
              {SUBS_USED}
              <Text style={styles.statSuffix}>/{SUBS_TOTAL}</Text>
            </Text>
            <Text style={styles.statLabel}>Abonnement</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${subsPct}%` }]} />
            </View>
          </View>
        </View>

        <View style={{ flex: 1 }} />

        <Pressable
          style={({ pressed }) => [
            styles.ctaWrap,
            pressed && { opacity: 0.92 },
          ]}
        >
          <LinearGradient
            colors={['#6C63FF', '#8E7CFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cta}
          >
            <MessageSquare size={18} color="#FFFFFF" strokeWidth={2.2} />
            <Text style={styles.ctaTxt}>Faire une réclamation</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 20, paddingBottom: 12 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 18,
  },
  hello: { color: SECONDARY, fontSize: 13 },
  name: { color: TEXT, fontSize: 22, fontWeight: '700', marginTop: 2 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionsCol: { gap: 12 },
  bigCard: {
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  bigCardShadowPurple: {
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  bigCardShadowBlue: {
    shadowColor: '#3B82F6',
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  bigCardIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigCardImg: {
    width: '100%',
    height: '100%',
  },
  bigCardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  bigCardSub: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    marginTop: 3,
    fontWeight: '500',
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT,
    marginTop: 22,
    marginBottom: 12,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: BG,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statValue: { fontSize: 18, fontWeight: '700', color: TEXT },
  statSuffix: { fontSize: 12, fontWeight: '600', color: MUTED },
  statLabel: { fontSize: 11, color: SECONDARY, marginTop: 2, fontWeight: '500' },

  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#EEECFF',
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: PRIMARY,
  },

  ctaWrap: {
    borderRadius: 16,
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 16,
  },
  ctaTxt: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
