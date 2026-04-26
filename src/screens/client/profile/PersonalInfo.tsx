import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../../context/AuthContext';
import {
  Camera,
  Check,
  Mail,
  Phone,
  User as UserIcon,
} from '../../../theme/icons';
import {
  BG,
  Field,
  PRIMARY,
  PrimaryButton,
  ScreenHeader,
  SECONDARY,
  TEXT,
} from './_shared';

function getInitials(name?: string) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || '').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
}

export default function PersonalInfo() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState('');

  const pickPhoto = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission', "Autorisez l'accès aux photos pour continuer.");
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!res.canceled && res.assets[0]) {
      await updateUser({ photo: res.assets[0].uri });
    }
  };

  const save = async () => {
    await updateUser({ name, phone });
    Alert.alert('Enregistré', 'Vos informations ont été mises à jour.');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <ScreenHeader title="Informations personnelles" />

        <View style={styles.avatarBlock}>
          <Pressable onPress={pickPhoto} style={styles.avatarWrap}>
            {user?.photo ? (
              <Image source={{ uri: user.photo }} style={styles.avatar} />
            ) : (
              <LinearGradient
                colors={['#FFFFFF', '#F9FAFF']}
                style={[styles.avatar, styles.avatarPlaceholder]}
              >
                {name ? (
                  <Text style={styles.avatarTxt}>{getInitials(name)}</Text>
                ) : (
                  <UserIcon size={36} color="#9CA3AF" />
                )}
              </LinearGradient>
            )}
            <View style={styles.avatarCam}>
              <Camera size={14} color="#FFFFFF" />
            </View>
          </Pressable>
          <Text style={styles.subtitle} numberOfLines={1}>
            {user?.name || 'Utilisateur'}
          </Text>
          <Pressable onPress={pickPhoto} hitSlop={6}>
            <Text style={styles.editPhoto}>Modifier la photo</Text>
          </Pressable>
        </View>

        <View style={styles.form}>
          <Field
            value={name}
            onChangeText={setName}
            placeholder="Nom complet"
            icon={<UserIcon size={20} color={SECONDARY} />}
          />
          <Field
            value={phone}
            onChangeText={setPhone}
            placeholder="Numéro de téléphone"
            keyboardType="phone-pad"
            icon={<Phone size={20} color={SECONDARY} />}
          />
          <Field
            value={email}
            onChangeText={setEmail}
            placeholder="Adresse email"
            keyboardType="email-address"
            autoCapitalize="none"
            icon={<Mail size={20} color={SECONDARY} />}
          />
        </View>

        <View style={{ flex: 1 }} />

        <View style={styles.footer}>
          <PrimaryButton
            label="Enregistrer les modifications"
            onPress={save}
            icon={<Check size={16} color="#FFFFFF" />}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },

  avatarBlock: { alignItems: 'center', marginBottom: 16 },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '600',
    color: TEXT,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatarPlaceholder: { backgroundColor: '#E5E7EB' },
  avatarTxt: { color: '#4B5563', fontWeight: '700', fontSize: 24 },
  avatarCam: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  editPhoto: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
    color: PRIMARY,
  },

  form: { gap: 0 },
  footer: { paddingTop: 4 },
});
