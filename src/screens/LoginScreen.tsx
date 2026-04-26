import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, gradients, inputBg, inputBorder } from '../theme/colors';
import { Eye, EyeOff, Lock, Phone } from '../theme/icons';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);
    try {
      await login(phone, password, 'client');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur de connexion');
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
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
          <View style={styles.header}>
            <Text style={styles.title}>Connexion</Text>
            <Text style={styles.subtitle}>Connectez-vous à votre compte</Text>
          </View>

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorTxt}>{error}</Text>
            </View>
          )}

          <View style={styles.form}>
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

            <View style={styles.inputWrap}>
              <View style={styles.iconLeft}>
                <Lock size={20} color={colors.gray600} />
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

            <Pressable
              style={({ pressed }) => [styles.submitWrap, pressed && { opacity: 0.9 }]}
              disabled={loading}
              onPress={handleSubmit}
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
                  <Text style={styles.submitTxt}>Se Connecter</Text>
                )}
              </LinearGradient>
            </Pressable>

            <Pressable hitSlop={8} onPress={() => {}}>
              <Text style={styles.forgot}>Mot de passe oublié ?</Text>
            </Pressable>
          </View>

          <View style={styles.divider} />

          <Pressable onPress={() => navigation.navigate('Register')} hitSlop={8}>
            <Text style={styles.createLink}>Créer un compte</Text>
          </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },
  scroll: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 28,
    paddingTop: 60,
    paddingBottom: 24,
  },
  header: { alignItems: 'center', marginBottom: 24 },
  title: {
    fontSize: 50,
    fontWeight: '800',
    color: colors.primaryDeep,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 20,
    color: colors.teal,
    marginTop: 8,
    fontWeight: '700',
  },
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
  forgot: {
    color: colors.gray500,
    fontSize: 17,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 10,
  },
  divider: {
    height: 1,
    width: 120,
    backgroundColor: colors.gray200,
    alignSelf: 'center',
    marginVertical: 18,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  createLink: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
