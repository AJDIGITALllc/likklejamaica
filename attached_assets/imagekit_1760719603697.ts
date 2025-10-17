/**
 * ImageKit URL builder utility
 * Constructs optimized media URLs with optional transformations
 */

export const IK_URL = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!;

/**
 * Build ImageKit URL with optional transformations
 * @param path - Media path (e.g. "/lj/seed/patty.mp4")
 * @param tr - Transformation string (e.g. "w-400,h-711,fo-auto")
 * @returns Full ImageKit URL
 */
export const ik = (path: string, tr?: string): string => {
  return `${IK_URL}${path}${tr ? `?tr=${tr}` : ""}`;
};
