/**
 * @file This file defines the color palette and theme for the UI components.
 */

/**
 * The color palette for the application.
 *
 * @property {string} green - The primary green color.
 * @property {string} yellow - The primary yellow color.
 * @property {string} black - The primary black color.
 * @property {string} white - The primary white color.
 * @property {string} red - The color used for danger or error states.
 * @property {string} greenDeep - A deeper shade of green, used for hover effects.
 * @property {string} yellowBright - A brighter shade of yellow.
 * @property {string} gray200 - A light gray color, used for borders.
 * @property {string} gray700 - A dark gray color, used for subtext.
 */
export const colors = {
  green: "#007847",
  yellow: "#FED100",
  black: "#000000",
  white: "#FFFFFF",
  red: "#D32F2F",
  greenDeep: "#006400",
  yellowBright: "#FFEA00",
  gray200: "#E0E0E0",
  gray700: "#4A4A4A",
};
/**
 * The theme object for the application.
 *
 * @remarks
 * This object defines the brand colors used throughout the UI.
 *
 * @property {object} brand - The brand-specific colors.
 * @property {string} brand.primary - The primary brand color.
 * @property {string} brand.primaryHover - The hover color for the primary brand color.
 * @property {string} brand.primaryTextOn - The text color to be used on the primary brand color.
 * @property {string} brand.bannerBg - The background color for banners.
 * @property {string} brand.bannerText - The text color for banners.
 * @property {string} brand.badgeBg - The background color for badges.
 * @property {string} brand.badgeText - The text color for badges.
 * @property {string} brand.navBg - The background color for the navigation bar.
 * @property {string} brand.navText - The text color for the navigation bar.
 * @property {string} brand.danger - The color for danger or error states.
 * @property {string} brand.cardBorder - The border color for cards.
 * @property {string} brand.subText - The color for subtext.
 */
export const theme = {
  brand: {
    primary: colors.green,
    primaryHover: colors.greenDeep,
    primaryTextOn: colors.white,
    bannerBg: colors.yellow,
    bannerText: colors.black,
    badgeBg: colors.yellow,
    badgeText: colors.black,
    navBg: colors.black,
    navText: colors.white,
    danger: colors.red,
    cardBorder: colors.gray200,
    subText: colors.gray700,
  },
};
/**
 * The type definition for the theme object.
 */
export type Theme = typeof theme;
