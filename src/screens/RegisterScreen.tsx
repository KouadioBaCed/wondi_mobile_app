import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth, UserRole } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, gradients, inputBg, inputBorder } from '../theme/colors';
import { ArrowLeft, Car, Eye, EyeOff, Lock, Phone, User } from '../theme/icons';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState(0);
  const [role, setRole] = useState<UserRole>('client');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const showEvt = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvt = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const show = Keyboard.addListener(showEvt, () => setKeyboardOpen(true));
    const hide = Keyboard.addListener(hideEvt, () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  const next = () => {
    if (!name.trim()) return setError('Veuillez saisir votre nom.');
    if (!phone.trim()) return setError('Veuillez saisir votre téléphone.');
    setError(null);
    setStep(1);
  };

  const submit = async () => {
    if (password.length < 6) return setError('Mot de passe : minimum 6 caractères.');
    if (password !== confirm) return setError('Les mots de passe ne correspondent pas.');
    setError(null);
    setLoading(true);
    try {
      await register({ name, phone, role, password });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={gradients.background}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.safe} edges={['top']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
          {!keyboardOpen && (
            <View style={styles.header}>
              <Pressable
                onPress={() => (step === 0 ? navigation.goBack() : setStep(0))}
                style={styles.backBtn}
                hitSlop={10}
              >
                <ArrowLeft size={20} color={colors.primaryDeep} />
              </Pressable>

              <Text style={styles.title}>Bienvenue !</Text>
              <Text style={styles.subtitle}>Créez votre compte</Text>

              <View style={styles.illustrationWrap}>
                <Image
                  source={require('../../assets/image_chauffeur/logo_inscription.png')}
                  style={styles.illustration}
                  resizeMode="contain"
                />
              </View>
            </View>
          )}

          <View style={[styles.card, { paddingBottom: 20 + insets.bottom }]}>
            {keyboardOpen && (
              <Pressable
                onPress={() => (step === 0 ? navigation.goBack() : setStep(0))}
                style={styles.cardBack}
                hitSlop={10}
              >
                <ArrowLeft size={18} color={colors.primaryDeep} />
                <Text style={styles.cardBackTxt}>Retour</Text>
              </Pressable>
            )}

            {error && (
              <View style={styles.errorBox}>
                <Text style={styles.errorTxt}>{error}</Text>
              </View>
            )}

            {step === 0 ? (
              <View style={styles.form}>
                <View style={styles.roleSwitch}>
                  <Pressable
                    onPress={() => setRole('client')}
                    style={styles.roleSlot}
                  >
                    {role === 'client' ? (
                      <LinearGradient
                        colors={gradients.button}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.roleActive}
                      >
                        <User size={18} color={colors.white} />
                        <Text style={styles.roleActiveTxt}>Client</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.roleInactive}>
                        <User size={18} color={colors.gray600} />
                        <Text style={styles.roleInactiveTxt}>Client</Text>
                      </View>
                    )}
                  </Pressable>

                  <Pressable
                    onPress={() => setRole('chauffeur')}
                    style={styles.roleSlot}
                  >
                    {role === 'chauffeur' ? (
                      <LinearGradient
                        colors={gradients.button}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.roleActive}
                      >
                        <Car size={18} color={colors.white} />
                        <Text style={styles.roleActiveTxt}>Chauffeur</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.roleInactive}>
                        <Car size={18} color={colors.gray600} />
                        <Text style={styles.roleInactiveTxt}>Chauffeur</Text>
                      </View>
                    )}
                  </Pressable>
                </View>

                <View style={styles.inputWrap}>
                  <View style={styles.iconLeft}>
                    <User size={20} color={colors.gray600} />
                  </View>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Nom et Prénom"
                    placeholderTextColor={colors.gray500}
                    style={styles.input}
                  />
                </View>

                <View style={styles.inputWrap}>
                  <View style={styles.iconLeft}>
                    <Phone size={20} color={colors.gray600} />
                  </View>
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    placeholder="Numéro de Téléphone"
                    placeholderTextColor={colors.gray500}
                    style={styles.input}
                  />
                </View>

                <Pressable
                  style={({ pressed }) => [styles.submitWrap, pressed && { opacity: 0.9 }]}
                  onPress={next}
                >
                  <LinearGradient
                    colors={gradients.button}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.submit}
                  >
                    <Text style={styles.submitTxt}>Continuer</Text>
                  </LinearGradient>
                </Pressable>
              </View>
            ) : (
              <View style={styles.form}>
                <View style={styles.inputWrap}>
                  <View style={styles.iconLeft}>
                    <Lock size={18} color={colors.gray600} />
                  </View>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    placeholder="Mot de passe"
                    placeholderTextColor={colors.gray500}
                    style={[styles.input, { paddingRight: 44 }]}
                  />
                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    style={styles.iconRight}
                    hitSlop={10}
                  >
                    {showPassword ? (
                      <EyeOff size={18} color={colors.gray400} />
                    ) : (
                      <Eye size={18} color={colors.gray400} />
                    )}
                  </Pressable>
                </View>

                <View style={styles.inputWrap}>
                  <View style={styles.iconLeft}>
                    <Lock size={18} color={colors.gray600} />
                  </View>
                  <TextInput
                    value={confirm}
                    onChangeText={setConfirm}
                    secureTextEntry={!showPassword}
                    placeholder="Confirmer le mot de passe"
                    placeholderTextColor={colors.gray500}
                    style={styles.input}
                  />
                </View>

                <Pressable
                  style={({ pressed }) => [styles.submitWrap, pressed && { opacity: 0.9 }]}
                  disabled={loading}
                  onPress={submit}
                >
                  <LinearGradient
                    colors={gradients.button}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.submit}
                  >
                    {loading ? (
                      <ActivityIndicator color={colors.white} />
                    ) : (
                      <Text style={styles.submitTxt}>Créer mon compte</Text>
                    )}
                  </LinearGradient>
                </Pressable>
              </View>
            )}

            <View style={styles.bottom}>
              <Text style={styles.bottomTxt}>Vous avez déjà un compte ? </Text>
              <Pressable onPress={() => navigation.replace('Login')}>
                <Text style={styles.link}>Se connecter</Text>
              </Pressable>
            </View>
          </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },
  scroll: { flexGrow: 1 },
  header: {
    backgroundColor: 'transparent',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 0,
    alignItems: 'center',
    overflow: 'hidden',
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    top: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    shadowColor: colors.primary,
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: {
    fontSize: 50,
    fontWeight: '800',
    color: colors.primaryDeep,
    marginTop: 16,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 20,
    color: colors.teal,
    marginTop: 8,
    fontWeight: '700',
  },
  illustrationWrap: { alignItems: 'center', marginTop: -40, marginBottom: -70 },
  illustration: { width: 440, height: 380 },

  card: {
    backgroundColor: 'transparent',
    paddingHorizontal: 24,
    paddingTop: 0,
    minHeight: 260,
  },
  cardBack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  cardBackTxt: { color: colors.primaryDeep, fontWeight: '600', fontSize: 13 },
  errorBox: {
    backgroundColor: colors.red50,
    borderColor: colors.red200,
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  errorTxt: { color: colors.red700, fontSize: 13, textAlign: 'center' },
  form: { gap: 14 },
  roleSwitch: {
    flexDirection: 'row',
    backgroundColor: inputBg,
    borderWidth: 1,
    borderColor: inputBorder,
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  roleSlot: { flex: 1 },
  roleActive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 9,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  roleInactive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 9,
  },
  roleActiveTxt: { color: colors.white, fontWeight: '700', fontSize: 15 },
  roleInactiveTxt: { color: colors.gray600, fontWeight: '600', fontSize: 15 },
  inputWrap: {
    position: 'relative',
    backgroundColor: inputBg,
    borderWidth: 1,
    borderColor: inputBorder,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 1,
  },
  input: {
    paddingVertical: 14,
    paddingLeft: 46,
    paddingRight: 14,
    fontSize: 16,
    fontWeight: '700',
    color: colors.dark,
  },
  iconLeft: {
    position: 'absolute',
    left: 14,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 1,
  },
  iconRight: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  submitWrap: {
    marginTop: 8,
    borderRadius: 10,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  submit: {
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitTxt: { color: colors.white, fontWeight: '700', fontSize: 20, letterSpacing: 0.3 },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  bottomTxt: { color: colors.gray500, fontSize: 14, textAlign: 'center' },
  link: { color: colors.teal, fontWeight: '700', fontSize: 14, textAlign: 'center' },
});
