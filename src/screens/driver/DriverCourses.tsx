import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, gradients } from '../../theme/colors';
import { Clock, MapPin } from '../../theme/icons';

const COURSES = [
  { id: 'C001', client: 'Aminata K.', from: 'Marché Hédzranawoé', to: 'Adidogomé', distance: '4.2 km', time: '12 min', price: 2500 },
  { id: 'C002', client: 'Koffi M.', from: 'Boutique Orange, Agoè', to: 'Université de Lomé', distance: '3.1 km', time: '9 min', price: 1800 },
  { id: 'C003', client: 'Sarah E.', from: 'Pharmacie du Port', to: 'Bè-Klikamé', distance: '5.8 km', time: '18 min', price: 3200 },
];

export default function DriverCourses() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Courses disponibles</Text>
        <Text style={styles.sub}>{COURSES.length} courses à proximité</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {COURSES.map((c) => (
          <View key={c.id} style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.client}>{c.client}</Text>
              <View style={styles.pricePill}>
                <Text style={styles.priceTxt}>{c.price.toLocaleString('fr-FR')} FCFA</Text>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.dotGreen} />
              <Text style={styles.addr} numberOfLines={1}>{c.from}</Text>
            </View>
            <View style={styles.row}>
              <View style={styles.dotRed} />
              <Text style={styles.addr} numberOfLines={1}>{c.to}</Text>
            </View>
            <View style={styles.meta}>
              <View style={styles.metaItem}>
                <MapPin size={12} color={colors.gray500} />
                <Text style={styles.metaTxt}>{c.distance}</Text>
              </View>
              <View style={styles.metaItem}>
                <Clock size={12} color={colors.gray500} />
                <Text style={styles.metaTxt}>{c.time}</Text>
              </View>
              <Pressable style={({ pressed }) => [styles.acceptWrap, pressed && { opacity: 0.9 }]}>
                <LinearGradient
                  colors={gradients.button}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.accept}
                >
                  <Text style={styles.acceptTxt}>Accepter</Text>
                </LinearGradient>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: '700', color: colors.dark },
  sub: { fontSize: 13, color: colors.gray500, marginTop: 2 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    gap: 6,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  client: { fontSize: 15, fontWeight: '700', color: colors.dark },
  pricePill: { backgroundColor: '#EEECFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  priceTxt: { fontSize: 12, fontWeight: '700', color: colors.primaryDeep },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  addr: { flex: 1, color: colors.gray700, fontSize: 13, fontWeight: '500' },
  dotGreen: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success },
  dotRed: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.danger },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaTxt: { fontSize: 12, color: colors.gray500 },
  acceptWrap: { marginLeft: 'auto', borderRadius: 999 },
  accept: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  acceptTxt: { color: colors.white, fontWeight: '700', fontSize: 12 },
});
