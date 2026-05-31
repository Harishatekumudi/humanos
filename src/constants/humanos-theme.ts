/**
 * HumanOS visual theme — cinematic twilight, moonlight calm.
 * Premium atmospheric design for intentional living.
 */

export const HumanOSColors = {
  /** Twilight base — charcoal blue, never pure black or white */
  background: '#13161E',
  backgroundDeep: '#0E1016',

  /** Atmospheric moonlight glows */
  glowMoonlight: '#4A5D78',
  glowIndigo: '#3E4568',
  glowTwilight: '#524A62',
  glowHorizon: '#2E3848',

  /** Glass surfaces — translucent, floating */
  glass: 'rgba(28, 34, 48, 0.65)',
  glassElevated: 'rgba(38, 45, 62, 0.78)',
  glassHighlight: 'rgba(52, 62, 82, 0.55)',
  glassBorder: 'rgba(168, 182, 210, 0.16)',
  glassBorderBright: 'rgba(200, 212, 235, 0.1)',

  /** Typography — moonlight hierarchy */
  textPrimary: '#E6EBF4',
  textSecondary: '#9BA6BA',
  textMuted: '#727E94',
  textSoft: '#5E6A7E',

  /** Accent — muted indigo-gray, never neon */
  accent: '#8A9BB8',
  accentSoft: '#6B7D9A',
  accentGlow: '#5A6E8C',
  accentMuted: 'rgba(90, 105, 135, 0.35)',

  /** Chips & pills */
  chipBackground: 'rgba(52, 62, 82, 0.55)',
  chipText: '#B8C4D8',
  chipBorder: 'rgba(168, 182, 210, 0.14)',

  /** Inputs */
  inputBackground: 'rgba(18, 22, 32, 0.75)',
  inputBorder: 'rgba(130, 145, 175, 0.22)',
  placeholder: '#6E7A90',

  /** Buttons */
  buttonPrimary: 'rgba(94, 110, 140, 0.45)',
  buttonPrimaryBorder: 'rgba(168, 182, 210, 0.28)',
  buttonPrimaryText: '#EEF2F8',
  buttonSoft: 'rgba(52, 62, 82, 0.5)',
  buttonSoftText: '#C5D0E2',
  buttonSoftBorder: 'rgba(130, 145, 175, 0.2)',

  /** Conversation */
  companionBubble: 'rgba(34, 40, 56, 0.82)',
  companionBubbleBorder: 'rgba(168, 182, 210, 0.14)',
  userBubble: 'rgba(44, 50, 68, 0.72)',
  userBubbleBorder: 'rgba(140, 155, 180, 0.12)',

  /** Tab bar */
  tabBar: 'rgba(22, 26, 36, 0.88)',
  tabBarBorder: 'rgba(168, 182, 210, 0.12)',
  tabIcon: '#7A879C',
  tabIconFocused: '#B8C8E0',
  tabLabel: '#727E94',
  tabLabelFocused: '#D8E2F0',

  /** Shadows — deep, soft, atmospheric */
  shadow: '#060810',
} as const;

/** Immersive layout rhythm — spacious, premium scale */
export const HumanOSSpacing = {
  screenHorizontal: 28,
  screenTop: 20,
  screenBottom: 148,
  cardRadius: 30,
  cardPadding: 30,
  cardPaddingHorizontal: 26,
  sectionGap: 26,
  heroBottom: 68,
  bubbleGap: 18,
  tabBarHeight: 84,
  tabBarBottom: 22,
} as const;

/** Typography scale — confident, cinematic hierarchy */
export const HumanOSTypography = {
  kicker: 13,
  label: 14,
  body: 17,
  bodyLarge: 19,
  caption: 15,
  button: 19,
  cardTitle: 24,
  cardValue: 24,
  pageTitle: 38,
  heroGreeting: 38,
  heroName: 56,
  heroSubheading: 20,
  bubble: 19,
  tabLabel: 13,
} as const;

/** Shared glass card styling for floating premium surfaces */
export const HumanOSGlass = {
  card: {
    backgroundColor: HumanOSColors.glassElevated,
    borderColor: HumanOSColors.glassBorder,
    borderWidth: 1,
    borderRadius: HumanOSSpacing.cardRadius,
    shadowColor: HumanOSColors.shadow,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.38,
    shadowRadius: 28,
    elevation: 10,
  },
  dock: {
    backgroundColor: HumanOSColors.glass,
    borderColor: HumanOSColors.glassBorder,
    borderWidth: 1,
    borderRadius: 30,
    shadowColor: HumanOSColors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.32,
    shadowRadius: 24,
    elevation: 8,
  },
} as const;
