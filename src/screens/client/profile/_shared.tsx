import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { ArrowLeft } from '../../../theme/icons';

export const TEXT = '#1F2937';
export const SECONDARY = '#6B7280';
export const PRIMARY = '#6C63FF';
export const BG = '#F5F7FB';
export const CARD = '#FFFFFF';
export const INPUT_BG = '#F1F3F9';
export const INPUT_BORDER = '#E0E3EB';

export function ScreenHeader({ title }: { title: string }) {
  const nav = useNavigation();
  return (
    <View style={styles.header}>
      <Pressable
        onPress={() => nav.goBack()}
        hitSlop={10}
        style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
      >
        <ArrowLeft size={22} color={TEXT} />
      </Pressable>
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.backBtn} />
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  icon,
}: {
  label: string;
  onPress?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.primaryBtnWrap, pressed && { opacity: 0.9 }]}
    >
      <LinearGradient
        colors={['#6C63FF', '#8E7CFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.primaryBtn}
      >
        {icon}
        <Text style={styles.primaryBtnTxt}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function Field({
  label,
  icon,
  rightIcon,
  ...inputProps
}: {
  label?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
} & TextInputProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.fieldWrap}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <View style={[styles.inputWrap, focused && styles.inputWrapFocused]}>
        {icon ? <View style={styles.iconLeft}>{icon}</View> : null}
        <TextInput
          {...inputProps}
          placeholderTextColor="#9CA3AF"
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
          style={[
            styles.input,
            icon ? { paddingLeft: 46 } : { paddingLeft: 14 },
            rightIcon ? { paddingRight: 44 } : null,
            inputProps.style,
          ]}
        />
        {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXT,
    flex: 1,
    textAlign: 'center',
  },

  primaryBtnWrap: {
    marginTop: 8,
    borderRadius: 10,
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 10,
  },
  primaryBtnTxt: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  fieldWrap: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: SECONDARY,
    marginBottom: 6,
    marginLeft: 2,
  },
  inputWrap: {
    position: 'relative',
    backgroundColor: INPUT_BG,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 1,
  },
  inputWrapFocused: {
    borderColor: PRIMARY,
    backgroundColor: '#FFFFFF',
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
  input: {
    paddingVertical: 14,
    paddingRight: 14,
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
  },
});
