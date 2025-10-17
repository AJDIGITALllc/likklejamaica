export const IK_URL = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!;
export const ik = (path: string, tr?: string) => `${IK_URL}${path}${tr ? `?tr=${tr}` : ""}`;
