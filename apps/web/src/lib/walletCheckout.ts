import { httpsCallable, getFunctions } from "firebase/functions";

export async function payWithWalletFirst(orderId: string, totalCents: number) {
  const fx = getFunctions();
  const balRes: any = await httpsCallable(fx, "walletBalance")();
  const bal = balRes.data.balanceCents || 0;

  const walletUse = Math.min(bal, totalCents);
  if (walletUse > 0) {
    await httpsCallable(fx, "walletSpend")({ amountCents: walletUse, orderId });
  }
  const remaining = totalCents - walletUse;
  return { remaining, walletUse };
}
