export const fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  extrabold: 'Poppins_800ExtraBold',
};

export const text = {
  regular: { fontFamily: fonts.regular, fontWeight: '400' as const },
  medium: { fontFamily: fonts.medium, fontWeight: '500' as const },
  semibold: { fontFamily: fonts.semibold, fontWeight: '600' as const },
  bold: { fontFamily: fonts.bold, fontWeight: '700' as const },
  extrabold: { fontFamily: fonts.extrabold, fontWeight: '800' as const },
};
