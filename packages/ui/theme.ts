export const colors = {
  green:'#007847', yellow:'#FED100', black:'#000000', white:'#FFFFFF',
  red:'#D32F2F', greenDeep:'#006400', yellowBright:'#FFEA00',
  gray200:'#E0E0E0', gray700:'#4A4A4A'
};
export const theme = {
  brand:{
    primary:colors.green, primaryHover:colors.greenDeep, primaryTextOn:colors.white,
    bannerBg:colors.yellow, bannerText:colors.black,
    badgeBg:colors.yellow, badgeText:colors.black,
    navBg:colors.black, navText:colors.white,
    danger:colors.red, cardBorder:colors.gray200, subText:colors.gray700
  }
};
export type Theme = typeof theme;
