import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Eye, EyeOff, Lock, Shield } from '../../../theme/icons';
import {
  BG,
  CARD,
  Field,
  PRIMARY,
  PrimaryButton,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

export default function Security() {
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [twoFA, setTwoFA] = useState(false);

  const save = () => {
    if (!oldPwd || !newPwd || !confirm) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    if (newPwd !== confirm) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
      return;
    }
    if (newPwd.length < 6) {
      Alert.alert('Erreur', 'Minimum 6 caractères.');
      return;
    }
    Alert.alert('Succès', 'Mot de passe mis à jour.');
  };

  const eyeFor = (visible: boolean, toggle: () => void) => (
    <Pressable onPress={toggle} hitSlop={8}>
      {visible ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Sécurité du compte" />

        <View style={styles.form}>
          <Field
            value={oldPwd}
            onChangeText={setOldPwd}
            placeholder="Ancien mot de passe"
            secureTextEntry={!showOld}
            icon={<Lock size={20} color={SECONDARY} />}
            rightIcon={eyeFor(showOld, () => setShowOld((v) => !v))}
          />
          <Field
            value={newPwd}
            onChangeText={setNewPwd}
            placeholder="Nouveau mot de passe"
            secureTextEntry={!showNew}
            icon={<Lock size={20} color={SECONDARY} />}
            rightIcon={eyeFor(showNew, () => setShowNew((v) => !v))}
          />
          <Field
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Confirmer le mot de passe"
            secureTextEntry={!showConfirm}
            icon={<Lock size={20} color={SECONDARY} />}
            rightIcon={eyeFor(showConfirm, () => setShowConfirm((v) => !v))}
          />

          <View style={styles.twoFACard}>
            <View style={styles.iconBox}>
              <Shield size={18} color={PRIMARY} />
            </View>
            <View style={styles.twoFABody}>
              <Text style={styles.twoFATitle}>Double authentification</Text>
              <Text style={styles.twoFADesc}>Sécurité renforcée par code SMS</Text>
            </View>
            <Switch
              value={twoFA}
              onValueChange={setTwoFA}
              trackColor={{ false: '#D1D5DB', true: PRIMARY }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={{ flex: 1 }} />

        <PrimaryButton
          label="Modifier le mot de passe"
          onPress={save}
          icon={<Check size={16} color="#FFFFFF" />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  form: { gap: 0 },
  twoFACard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: CARD,
    borderRadius: 14,
    padding: 14,
    marginTop: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  twoFABody: { flex: 1 },
  twoFATitle: { fontSize: 14, fontWeight: '600', color: TEXT },
  twoFADesc: { fontSize: 12, color: SECONDARY, marginTop: 2 },
});
