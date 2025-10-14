export type UserRole = 'customer' | 'seller' | 'admin';

export type Deal = {
  id: string;
  title: string;
  priceCents: number;
  active: boolean;
  thumbnailUrl?: string;
};

export type Order = {
  id: string;
  dealId: string;
  amountCents: number;
  status: 'created' | 'paid' | 'refunded' | 'redeemed';
  qrCode?: string;
};
