import { useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ChevronDown,
  ChevronUp,
  Mail,
  MessageCircle,
  Phone,
  PhoneCall,
} from '../../../theme/icons';
import {
  BG,
  CARD,
  PRIMARY,
  PrimaryButton,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

type QA = { q: string; a: string };

const FAQ: QA[] = [
  {
    q: 'Comment commander une course ?',
    a: "Ouvrez l'accueil, saisissez votre destination, choisissez le type de véhicule et confirmez.",
  },
  {
    q: 'Comment modifier mon moyen de paiement ?',
    a: 'Rendez-vous dans Profil → Moyens de paiement pour ajouter, modifier ou définir un moyen par défaut.',
  },
  {
    q: 'Puis-je annuler une course ?',
    a: "Oui, tant que le chauffeur n'est pas arrivé. Des frais peuvent s'appliquer après acceptation.",
  },
  {
    q: 'Comment contacter le support ?',
    a: 'Utilisez le bouton "Contacter le support" ci-dessous ou appelez le numéro indiqué.',
  },
];

export default function Support() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen((cur) => (cur === i ? null : i));

  const callSupport = () => Linking.openURL('tel:+2252722000000');
  const emailSupport = () => Linking.openURL('mailto:support@wondi.app');
  const openChat = () => Alert.alert('Support', 'Le chat en direct arrive bientôt.');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Aide & support" />

        <Text style={styles.sectionLabel}>Questions fréquentes</Text>
        <View style={styles.faqList}>
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <Pressable
                key={i}
                onPress={() => toggle(i)}
                style={styles.faqItem}
              >
                <View style={styles.faqHeader}>
                  <Text style={styles.faqQ} numberOfLines={2}>
                    {item.q}
                  </Text>
                  {isOpen ? (
                    <ChevronUp size={16} color={SECONDARY} />
                  ) : (
                    <ChevronDown size={16} color={SECONDARY} />
                  )}
                </View>
                {isOpen && <Text style={styles.faqA}>{item.a}</Text>}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionLabel}>Contact</Text>
        <View style={styles.contactRow}>
          <Pressable onPress={callSupport} style={styles.contactBtn}>
            <View style={styles.contactIcon}>
              <PhoneCall size={18} color={PRIMARY} />
            </View>
            <Text style={styles.contactLabel}>Appel</Text>
          </Pressable>
          <Pressable onPress={emailSupport} style={styles.contactBtn}>
            <View style={styles.contactIcon}>
              <Mail size={18} color={PRIMARY} />
            </View>
            <Text style={styles.contactLabel}>Email</Text>
          </Pressable>
          <Pressable onPress={openChat} style={styles.contactBtn}>
            <View style={styles.contactIcon}>
              <MessageCircle size={18} color={PRIMARY} />
            </View>
            <Text style={styles.contactLabel}>Chat</Text>
          </Pressable>
        </View>

        <View style={{ flex: 1 }} />

        <PrimaryButton
          label="Contacter le support"
          onPress={callSupport}
          icon={<Phone size={16} color="#FFFFFF" />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  sectionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: SECONDARY,
    marginBottom: 8,
    marginLeft: 2,
    marginTop: 4,
  },

  faqList: { gap: 8, marginBottom: 18 },
  faqItem: {
    backgroundColor: CARD,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  faqQ: { flex: 1, fontSize: 13, fontWeight: '600', color: TEXT },
  faqA: {
    marginTop: 8,
    fontSize: 12,
    color: SECONDARY,
    lineHeight: 17,
  },

  contactRow: {
    flexDirection: 'row',
    gap: 10,
  },
  contactBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: CARD,
    borderRadius: 14,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactLabel: { fontSize: 12, fontWeight: '600', color: TEXT },
});
