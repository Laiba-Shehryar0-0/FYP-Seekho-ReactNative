/**
 * Seekho — Centralized Color Theme
 * Import this file instead of hardcoding hex values in screens/components.
 *
 * Usage:
 *   import { COLORS } from '../../theme/colors';
 *   backgroundColor: COLORS.primary
 */

// ─────────────────────────────────────────────
// BRAND / PRIMARY
// ─────────────────────────────────────────────
export const primary        = '#4E8D9C';   // main teal — buttons, headers, accents
export const primaryDark    = '#3d7d8a';   // darker teal — pressed states, shadows
export const primaryDeeper  = '#2d6070';   // deepest teal — ForgotPassword header bg
export const primaryLight   = '#C5E8ED';   // light teal — old drawer bg (kept for reference)
export const primaryPale    = '#C0DCE6';   // very light teal — subtle tint surfaces
export const primaryMid     = '#7ECAD8';   // mid teal — decorative / chart accents
export const primaryDeep2   = '#1A4F5C';   // deep teal — drawer label text
export const accentDark     = '#3A6B78';   // bottom-tab center button bg

// ─────────────────────────────────────────────
// BACKGROUND / SURFACE
// ─────────────────────────────────────────────
export const background     = '#EEF2F5';   // main app background (screens)
export const surface        = '#FFFFFF';   // cards, modals, drawer bg
export const surfaceAlt     = '#F5F8FA';   // alternate surface — subtle separators
export const surfaceMuted   = '#FAFAFA';   // almost white — list items
export const surfaceDark    = '#1E1E1E';   // dark header bg (Header.js)
export const surfaceDeep    = '#282534';   // very dark — legacy, mostly replaced

// ─────────────────────────────────────────────
// TEXT
// ─────────────────────────────────────────────
export const textDark       = '#1e293b';   // primary text — headings, labels
export const textPrimary    = '#000000';   // pure black — high-emphasis text
export const textSecondary  = '#555555';   // secondary body text
export const textMuted      = '#79869F';   // subtitles, descriptions
export const textSubtle     = '#969AA8';   // captions, helper text, "forgot password"
export const textGray       = '#64748b';   // admin-panel label grey
export const textLight      = '#888888';   // tab icons inactive, minor labels
export const textWhite      = '#FFFFFF';   // text on dark/colored backgrounds
export const textPlaceholder = '#AAAAAA';  // TextInput placeholderTextColor

// ─────────────────────────────────────────────
// BORDER / DIVIDER
// ─────────────────────────────────────────────
export const borderLight    = '#CCCCCC';   // light dividers, input bottom borders
export const borderMedium   = '#E0E0E0';   // drawer menu separators
export const borderStrong   = '#e2e8f0';   // card borders, admin input borders
export const borderTeal     = '#A8D5DB';   // teal-tinted borders (old drawer)

// ─────────────────────────────────────────────
// ICON COLORS
// ─────────────────────────────────────────────
export const iconDark       = '#05375a';   // dark-blue icons inside inputs (SignIn/Up)
export const iconGray       = '#64748b';   // admin panel icons

// ─────────────────────────────────────────────
// STATUS / SEMANTIC
// ─────────────────────────────────────────────
export const error          = '#ef4444';   // validation errors
export const errorDark      = '#C62828';   // severe error / delete actions
export const success        = '#4CAF50';   // success states
export const successDark    = '#2E7D32';   // success pressed / dark variant
export const warning        = '#FDCC0D';   // warnings / highlights
export const orange         = '#FE8C00';   // default Button component fallback color
export const cyan           = '#00B4D8';   // legacy quiz button color (replaced by primary)

// ─────────────────────────────────────────────
// NEUTRAL GRAYS (misc UI)
// ─────────────────────────────────────────────
export const gray100        = '#F5F5F5';   // very light grey surface
export const gray200        = '#F0F0F0';   // light grey
export const gray300        = '#EEEEEE';   // subtle divider
export const gray400        = '#E1E1E1';   // input borders
export const gray500        = '#A3A3A3';   // medium grey
export const gray600        = '#666666';   // body text fallback
export const gray700        = '#454545';   // strong text
export const gray800        = '#333333';   // near-black text
export const gray900        = '#222222';   // very dark fallback
export const grayBlue       = '#6B7280';   // onboarding NEXT button (grey)

// ─────────────────────────────────────────────
// NAVY / BLUE ACCENTS
// ─────────────────────────────────────────────
export const navyDeep       = '#022150';   // very dark navy — AiChatBot, GroupChat, PDFViewer headers
export const navyMid        = '#3E5C89';   // medium navy — ChangePassword/OPTscreen header gradient
export const linkBlue       = '#0066cc';   // hyperlink blue — ChatUserProfile
export const emerald        = '#10B981';   // emerald green — DifficultyLevels card

// ─────────────────────────────────────────────
// ADDITIONAL TEXT
// ─────────────────────────────────────────────
export const textAlmostBlack = '#212121';  // near-black — Tabs text labels
export const textDeep        = '#2A2A2A';  // deep near-black — discussion card body
export const textBlackest    = '#111111';  // near pitch-black — slides bw theme title

// ─────────────────────────────────────────────
// ADDITIONAL SURFACES
// ─────────────────────────────────────────────
export const surfaceBlue     = '#F0F4F7';  // light blue-gray surface — headers, cards, scan
export const surfaceLight    = '#F2F2F2';  // very light gray — chat message bubbles

// ─────────────────────────────────────────────
// TOGGLE / SWITCH COLORS
// ─────────────────────────────────────────────
export const toggleTeal       = '#4db6ac'; // teal switch active track (PrivacySettings)
export const toggleTealDark   = '#00695c'; // dark teal switch thumb active
export const toggleGray       = '#767577'; // gray switch thumb inactive
export const toggleTrackFalse = '#f4f3f4'; // false-state switch track background

// ─────────────────────────────────────────────
// MISC SEMANTIC
// ─────────────────────────────────────────────
export const grayMid         = '#BFBFBF';  // mid gray — OPTscreen dot indicators
export const errorLight      = '#F87171';  // light red — discussion downvote icon

// ─────────────────────────────────────────────
// OVERLAY / TRANSPARENCY HELPERS
// ─────────────────────────────────────────────
export const overlayLight    = 'rgba(255,255,255,0.25)';  // logo circle bg
export const overlayBorder   = 'rgba(255,255,255,0.4)';   // logo circle border
export const overlayWhite85  = 'rgba(255,255,255,0.85)';  // back-button text on dark bg
export const overlayDark     = 'rgba(0,0,0,0.5)';         // modal / screen overlays
export const overlayDark45   = 'rgba(0,0,0,0.45)';        // slightly lighter dark overlay
export const overlayDark20   = 'rgba(0,0,0,0.2)';         // subtle shadow overlay
export const overlayWhite70  = 'rgba(255,255,255,0.7)';   // chat timestamp background
export const overlayWhite45  = 'rgba(255,255,255,0.45)';  // slide badge semi-transparent
export const primaryTint     = 'rgba(78,141,156,0.06)';   // very light teal — admin button bg

// ─────────────────────────────────────────────
// EXTRA MISC
// ─────────────────────────────────────────────
export const peach           = '#FFDDC1';  // light peach — GroupChat message bubble
export const orangePure      = '#FFA500';  // pure orange — GroupChat online indicator
export const hotPink         = '#f50057';  // hot pink — destructive delete action
export const textDeepest     = '#1A1A1A';  // near-black — MyProfile labels
export const surfaceBlueMid  = '#f0f0f7';  // bluish-gray surface — ForumScreen

// ─────────────────────────────────────────────
// SLIDES SCREEN SPECIFIC (StyleSheet usage)
// ─────────────────────────────────────────────
export const slideCaptionDark  = '#1A2A3A'; // dark navy — slide overlay caption area
export const slideMutedBlue    = '#7A8A9A'; // muted blue-gray — slide caption text
export const slideBorderBlue   = '#E0E8EE'; // light blue border — slide list separators
export const slideOverlayBg    = '#3A5060'; // dark teal — slide overlay background
export const slideBodyColor    = '#4A6070'; // teal-gray — slide body/description text

// ─────────────────────────────────────────────
// CONVENIENCE GROUPED OBJECT
// (for components that prefer a single import)
// ─────────────────────────────────────────────
export const COLORS = {
  // Brand
  primary,
  primaryDark,
  primaryDeeper,
  primaryLight,
  primaryPale,
  primaryMid,
  primaryDeep2,
  accentDark,

  // Background / Surface
  background,
  surface,
  surfaceAlt,
  surfaceMuted,
  surfaceDark,
  surfaceDeep,

  // Text
  textDark,
  textPrimary,
  textSecondary,
  textMuted,
  textSubtle,
  textGray,
  textLight,
  textWhite,
  textPlaceholder,

  // Border
  borderLight,
  borderMedium,
  borderStrong,
  borderTeal,

  // Icon
  iconDark,
  iconGray,

  // Status
  error,
  errorDark,
  success,
  successDark,
  warning,
  orange,
  cyan,

  // Neutrals
  gray100,
  gray200,
  gray300,
  gray400,
  gray500,
  gray600,
  gray700,
  gray800,
  gray900,
  grayBlue,

  // Navy / Blue accents
  navyDeep,
  navyMid,
  linkBlue,
  emerald,

  // Additional text
  textAlmostBlack,
  textDeep,
  textBlackest,

  // Additional surfaces
  surfaceBlue,
  surfaceLight,

  // Toggle / switch
  toggleTeal,
  toggleTealDark,
  toggleGray,
  toggleTrackFalse,

  // Misc semantic
  grayMid,
  errorLight,

  // Overlays
  overlayLight,
  overlayBorder,
  overlayWhite85,
  overlayDark,
  overlayDark45,
  overlayDark20,
  overlayWhite70,
  overlayWhite45,
  primaryTint,

  // Extra misc
  peach,
  orangePure,
  hotPink,
  textDeepest,
  surfaceBlueMid,

  // Slides-specific
  slideCaptionDark,
  slideMutedBlue,
  slideBorderBlue,
  slideOverlayBg,
  slideBodyColor,

  // Shorthands
  white: surface,
  black: textPrimary,
};

export default COLORS;
