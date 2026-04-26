import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Check } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BG = '#F0EFFF';
const CARD = '#FFFFFF';
const PRIMARY = '#7B6FE8';
const PRIMARY_LIGHT = '#9B8DF5';
const TEXT_DARK = '#2D2D2D';
const GRAY = '#888888';

type Plan = 'week' | 'month';

type Offer = {
  id: string;
  courses: number;
  price: number;
  days: number;
};

const OFFERS: Record<Plan, Offer[]> = {
  week: [
    { id: 'w1', courses: 10, price: 8000, days: 7 },
    { id: 'w2', courses: 25, price: 18000, days: 7 },
  ],
  month: [
    { id: 'm1', courses: 50, price: 40000, days: 30 },
    { id: 'm2', courses: 100, price: 80000, days: 30 },
  ],
};

export default function ChooseOffer() {
  const nav = useNavigation();
  const [plan, setPlan] = useState<Plan>('month');

  const subscribe = (o: Offer) => {
    Alert.alert(
      'Souscription',
      `${o.courses} courses · ${o.price.toLocaleString('fr-FR')} FCFA · ${o.days} jours`,
    );
  };

  const items = OFFERS[plan];
  const unit = plan === 'month' ? 'FCFA / mois' : 'FCFA / semaine';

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
          <Text style={styles.headerTitle}>Choisir une Offre</Text>
          <View style={styles.backBtn} />
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.merged}>
          <View style={styles.tabsWrap}>
            {(['week', 'month'] as Plan[]).map((p) => {
              const active = plan === p;
              const label = p === 'week' ? 'Offres à la Semaine' : 'Offres au Mois';
              if (active) {
                return (
                  <LinearGradient
                    key={p}
                    colors={[PRIMARY, PRIMARY_LIGHT]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.tabActive}
                  >
                    <Pressable onPress={() => setPlan(p)} style={styles.tabInner}>
                      <Text style={styles.tabTxtActive}>{label}</Text>
                    </Pressable>
                  </LinearGradient>
                );
              }
              return (
                <Pressable
                  key={p}
                  onPress={() => setPlan(p)}
                  style={[styles.tab, styles.tabInner]}
                >
                  <Text style={styles.tabTxt}>{label}</Text>
                </Pressable>
              );
            })}
          </View>

          {items.map((o, idx) => (
            <View
              key={o.id}
              style={[styles.offerItem, idx > 0 && styles.offerItemDivider]}
            >
              <View style={styles.cardHead}>
                <Text style={styles.coursesNum}>{o.courses}</Text>
                <Text style={styles.coursesWord}>Courses</Text>
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.price}>
                  {o.price.toLocaleString('fr-FR')}
                </Text>
                <Text style={styles.unit}>{unit}</Text>
              </View>

              <View style={styles.validityRow}>
                <View style={styles.checkBox}>
                  <Check size={12} color={PRIMARY} strokeWidth={3} />
                </View>
                <Text style={styles.validityTxt}>Valable {o.days} jours</Text>
              </View>

              <Pressable
                onPress={() => subscribe(o)}
                style={({ pressed }) => [
                  styles.subBtnWrap,
                  pressed && { opacity: 0.92 },
                ]}
              >
                <LinearGradient
                  colors={[PRIMARY, PRIMARY_LIGHT]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.subBtn}
                >
                  <Text style={styles.subBtnTxt}>Souscrire</Text>
                </LinearGradient>
              </Pressable>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG },

  header: {
    paddingBottom: 50,
  },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 36,
    paddingBottom: 16,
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
  },

  merged: {
    backgroundColor: CARD,
    borderRadius: 20,
    marginTop: -30,
    padding: 14,
  },
  tabsWrap: {
    flexDirection: 'row',
    backgroundColor: '#F3F1FB',
    borderRadius: 30,
    padding: 4,
    marginBottom: 8,
  },
  tab: { flex: 1, borderRadius: 24 },
  tabActive: { flex: 1, borderRadius: 24 },
  tabInner: {
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  tabTxt: { color: PRIMARY_LIGHT, fontSize: 13, fontWeight: '600' },
  tabTxtActive: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },

  offerItem: {
    paddingVertical: 14,
  },
  offerItemDivider: {
    borderTopWidth: 1,
    borderTopColor: '#EDEBFB',
  },
  cardHead: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  coursesNum: {
    fontSize: 42,
    fontWeight: '800',
    color: PRIMARY,
    lineHeight: 46,
  },
  coursesWord: {
    fontSize: 22,
    fontWeight: '700',
    color: PRIMARY,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginTop: 4,
  },
  price: { fontSize: 20, fontWeight: '700', color: TEXT_DARK },
  unit: { fontSize: 13, color: GRAY },

  validityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  checkBox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EEECFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  validityTxt: { fontSize: 13, color: TEXT_DARK, fontWeight: '500' },

  subBtnWrap: {
    marginTop: 14,
    borderRadius: 12,
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  subBtn: {
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subBtnTxt: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
