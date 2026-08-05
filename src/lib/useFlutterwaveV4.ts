/**
 * Custom Flutterwave V4 inline checkout hook.
 * Loads the checkout script once and calls FlutterwaveCheckout
 * with `client_id` (V4 UUID format) instead of the legacy `PBFPubKey`.
 */

export interface FwConfig {
  tx_ref: string;
  amount: number;
  currency?: string;
  payment_options?: string;
  customer: { email: string; name: string; phone_number?: string };
  customizations?: { title?: string; description?: string; logo?: string };
}

export interface FwResponse {
  status: 'successful' | 'cancelled' | string;
  tx_ref: string;
  flw_ref: string;
  transaction_id?: number;
}

declare global {
  interface Window {
    FlutterwaveCheckout: (config: Record<string, unknown>) => { close: () => void };
  }
}

let scriptPromise: Promise<void> | null = null;

function ensureScript(): Promise<void> {
  // Already resolved — global function is available
  if (typeof window.FlutterwaveCheckout === 'function') return Promise.resolve();
  // Already loading — return the same promise
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById('flw-v4-script') as HTMLScriptElement | null;
    if (existing) {
      // Script tag exists but may already be loaded; check readyState
      if ((existing as any).readyState === 'complete' || typeof window.FlutterwaveCheckout === 'function') {
        resolve(); return;
      }
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Flutterwave script failed to load')));
      return;
    }
    const s = document.createElement('script');
    s.id = 'flw-v4-script';
    s.src = 'https://checkout.flutterwave.com/v3.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Flutterwave script failed to load'));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export function openFlutterwaveCheckout(
  config: FwConfig,
  callbacks: {
    callback: (res: FwResponse) => void;
    onClose?: () => void;
  }
): void {
  ensureScript().then(() => {
    window.FlutterwaveCheckout({
      public_key: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY as string,
      tx_ref: config.tx_ref,
      amount: config.amount,
      currency: config.currency ?? 'NGN',
      payment_options: config.payment_options ?? 'card,ussd,banktransfer',
      customer: config.customer,
      customizations: config.customizations ?? {},
      callback: (res: FwResponse) => callbacks.callback(res),
      onclose: () => callbacks.onClose?.(),
    });
  }).catch(err => console.error('Flutterwave load error:', err));
}
