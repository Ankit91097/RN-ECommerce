import { moderateScaleSize } from '../utils/responsive';

const FONT_SIZE = {
  s: moderateScaleSize(10),
  xs: moderateScaleSize(12),
  sm: moderateScaleSize(14),
  md: moderateScaleSize(16),
  lg: moderateScaleSize(18),
  xl: moderateScaleSize(20),
  xxl: moderateScaleSize(24),
  xxxl: moderateScaleSize(35),
};

const FONT_WEIGHT = {
  regular: '400',
  medium: '600',
  semiBold: '700',
  bold: '900',
};

export const FONT_FAMILY = {
  inter: 'Inter-VariableFont_opsz,wght',
  interItalic: 'Inter-Italic-VariableFont_opsz,wght',
  kaushan: 'KaushanScript-Regular',
};

const TYPOGRAPHY = {
  h1: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.medium,
    fontFamily: 'Poppins-Black',
  },
  h2: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    fontFamily: 'Poppins-Black',
  },
  h4: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.semiBold,
    fontFamily: 'Poppins-Black',
  },
  h5: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    fontFamily: 'Poppins-Black',
  },
  h6: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semiBold,
    fontFamily: 'Poppins-Black',
  },
  h7: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.semiBold,
    fontFamily: 'Poppins-Black',
  },
  paragraph: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
    fontFamily: 'Poppins-Black',
  },
  h8: {
    fontSize: FONT_SIZE.s,
    fontWeight: FONT_WEIGHT.medium,
    fontFamily: 'Poppins-Black',
  },
};

export { FONT_SIZE, FONT_WEIGHT };
export default TYPOGRAPHY;
