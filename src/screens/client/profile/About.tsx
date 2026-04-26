import { LinearGradient } from 'expo-linear-gradient';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, Sparkles } from '../../../theme/icons';
import { BG, CARD, PRIMARY, ScreenHeader, SECONDARY, TEXT } from './_shared';

const APP_NAME = 'Wondi';
const APP_TAGLINE = 'Votre VTC, partout, à tout moment.';
const APP_VERSION = '1.0.0';

type Link = { label: string; url?: string };

const LEGAL: Link[] = [
  { label: "Conditions générales d'utilisation" },
  { label: 'Politique de confidentialité' },
  { label: 'Mentions légales' },
];

export default function About() {
  const open = (url?: string) => {
    if (url) Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="À propos" />

        <View style={styles.hero}>
          <LinearGradient
            colors={['#6C63FF', '#8E7CFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logo}
          >
            <Sparkles size={36} color="#FFFFFF" />
          </LinearGradient>
          <Text style={styles.appName}>{APP_NAME}</Text>
          <Text style={styles.tagline}>{APP_TAGLINE}</Text>
          <View style={styles.versionPill}>
            <Text style={styles.versionTxt}>Version {APP_VERSION}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Informations légales</Text>
        <View style={styles.list}>
          {LEGAL.map((l, i) => (
            <Pressable
              key={i}
              onPress={() => open(l.url)}
              style={[styles.row, i < LEGAL.length - 1 && styles.rowDivider]}
            >
              <Text style={styles.rowLabel}>{l.label}</Text>
              <ChevronRight size={16} color="#9CA3AF" />
            </Pressable>
          ))}
        </View>

        <View style={{ flex: 1 }} />

        <Text style={styles.footer}>© 2026 {APP_NAME}. Tous droits réservés.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  hero: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: PRIMARY,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  appName: {
    marginTop: 14,
    fontSize: 24,
    fontWeight: '700',
    color: TEXT,
    letterSpacing: 0.3,
  },
  tagline: {
    marginTop: 4,
    fontSize: 13,
    color: SECONDARY,
    textAlign: 'center',
  },
  versionPill: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#EEF2FF',
  },
  versionTxt: { fontSize: 12, fontWeight: '600', color: PRIMARY },

  sectionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: SECONDARY,
    marginBottom: 8,
    marginLeft: 2,
  },
  list: {
    backgroundColor: CARD,
    borderRadius: 14,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  rowLabel: { flex: 1, fontSize: 13, fontWeight: '500', color: TEXT },

  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 4,
  },
});
