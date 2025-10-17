import { ik } from "./imagekit";

export const ASSETS = {
  favicon16: () => ik("/lj/assets/favicons/favicon-16.png"),
  favicon32: () => ik("/lj/assets/favicons/favicon-32.png"),
  appleTouch: () => ik("/lj/assets/favicons/apple-touch-icon.png"),
  chrome192: () => ik("/lj/assets/favicons/android-chrome-192.png"),
  chrome512: () => ik("/lj/assets/favicons/android-chrome-512.png"),
  logo: (tr?: string) => ik("/lj/assets/logos/lj-logo.svg", tr),
  product: (file: string, tr?: string) => ik(`/lj/assets/products/${file}`, tr),
};
