export const APP_URL = (
  import.meta.env.VITE_APP_URL ||
  'https://starnetwork-coreworldmodel.hf.space'
).replace(/\/+$/, '');

export const APP_LINKS = {
  docs: `${APP_URL}/docs`,
  pricing: `${APP_URL}/pricing`,
  login: `${APP_URL}/login`,
  signup: `${APP_URL}/login?mode=signup`,
  studio: `${APP_URL}/app?tab=analyze`,
  developers: `${APP_URL}/app?tab=developers`,
  billing: `${APP_URL}/app?tab=billing`,
  apps: `${APP_URL}/apps`,
  privacy: `${APP_URL}/privacy`,
  terms: `${APP_URL}/terms`,
} as const;

export type SandboxPresetId =
  | 'general'
  | 'security_cctv'
  | 'retail_inventory'
  | 'safety_ppe'
  | 'property_inspection';

export const SANDBOX_PRESETS: { id: SandboxPresetId; label: string }[] = [
  { id: 'general', label: 'General' },
  { id: 'security_cctv', label: 'Security & CCTV' },
  { id: 'retail_inventory', label: 'Retail & Stock' },
  { id: 'safety_ppe', label: 'Safety & PPE' },
  { id: 'property_inspection', label: 'Property Inspection' },
];

export interface SandboxDetectedObject {
  id?: string;
  label: string;
  confidence: number;
  bbox: [number, number, number, number];
}

export interface SandboxScorecard {
  score: number;
  grade: string;
  risk_level?: string;
  action_items?: string[];
}

export interface SandboxAnalyzeResult {
  preset: string;
  scene_description: string;
  objects: SandboxDetectedObject[];
  scorecard?: SandboxScorecard;
  elapsed_ms?: number;
  sandbox_remaining?: number;
}

export class SandboxRateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SandboxRateLimitError';
  }
}

export interface BillingConfig {
  stripe_enabled: boolean;
  paystack_enabled: boolean;
  prices: {
    pro: { USD: number; NGN: number };
    business: { USD: number; NGN: number };
  };
  credit_packs: {
    pack_100: { name: string; credits: number; USD: number; NGN: number };
    pack_350: { name: string; credits: number; USD: number; NGN: number };
  };
}

export const DEFAULT_BILLING_CONFIG: BillingConfig = {
  stripe_enabled: true,
  paystack_enabled: true,
  prices: {
    pro: { USD: 49, NGN: 69000 },
    business: { USD: 149, NGN: 220000 },
  },
  credit_packs: {
    pack_100: { name: 'Audit Pack 100', credits: 100, USD: 19, NGN: 29000 },
    pack_350: { name: 'Studio Pack 350', credits: 350, USD: 49, NGN: 75000 },
  },
};

export interface MarketplaceApp {
  id: string;
  name: string;
  developer: string;
  description: string;
  external_link?: string;
  tags?: string[];
}

export const MAX_SANDBOX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read the selected image.'));
    reader.readAsDataURL(file);
  });
}

export async function analyzeSandboxImage(
  imageBase64: string,
  preset: SandboxPresetId
): Promise<SandboxAnalyzeResult> {
  const res = await fetch(`${APP_URL}/api/sandbox/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_base64: imageBase64,
      preset,
    }),
  });

  if (res.status === 429) {
    let detail =
      'You have reached the hourly sandbox limit. Create a free account for 50 monthly analyses and full video audits.';
    try {
      const err = (await res.json()) as { detail?: string };
      if (err?.detail) detail = err.detail;
    } catch {
      // use fallback detail
    }
    throw new SandboxRateLimitError(detail);
  }

  if (!res.ok) {
    let detail = `Analysis request failed (${res.status}). Please try again.`;
    try {
      const err = (await res.json()) as { detail?: string };
      if (err?.detail) detail = err.detail;
    } catch {
      // use fallback detail
    }
    throw new Error(detail);
  }

  const data = (await res.json()) as Partial<SandboxAnalyzeResult>;
  return {
    preset: data.preset || preset,
    scene_description: data.scene_description || 'Analysis complete.',
    objects: Array.isArray(data.objects) ? data.objects : [],
    scorecard: data.scorecard,
    elapsed_ms: data.elapsed_ms,
    sandbox_remaining: data.sandbox_remaining,
  };
}

export async function fetchBillingConfig(signal?: AbortSignal): Promise<BillingConfig> {
  try {
    const res = await fetch(`${APP_URL}/api/billing/config`, { signal });
    if (!res.ok) return DEFAULT_BILLING_CONFIG;
    const data = (await res.json()) as {
      stripe_enabled?: boolean;
      paystack_enabled?: boolean;
      prices?: {
        pro?: { USD: number; NGN: number };
        business?: { USD: number; NGN: number };
        enterprise?: { USD: number; NGN: number };
      };
      credit_packs?: {
        pack_100?: { name: string; credits: number; USD: number; NGN: number };
        pack_350?: { name: string; credits: number; USD: number; NGN: number };
      };
    };

    return {
      stripe_enabled: data.stripe_enabled ?? DEFAULT_BILLING_CONFIG.stripe_enabled,
      paystack_enabled: data.paystack_enabled ?? DEFAULT_BILLING_CONFIG.paystack_enabled,
      prices: {
        pro: data.prices?.pro ?? DEFAULT_BILLING_CONFIG.prices.pro,
        business:
          data.prices?.business ??
          data.prices?.enterprise ??
          DEFAULT_BILLING_CONFIG.prices.business,
      },
      credit_packs: {
        pack_100: data.credit_packs?.pack_100 ?? DEFAULT_BILLING_CONFIG.credit_packs.pack_100,
        pack_350: data.credit_packs?.pack_350 ?? DEFAULT_BILLING_CONFIG.credit_packs.pack_350,
      },
    };
  } catch {
    return DEFAULT_BILLING_CONFIG;
  }
}

export async function fetchMarketplaceApps(signal?: AbortSignal): Promise<MarketplaceApp[]> {
  try {
    const res = await fetch(`${APP_URL}/api/v1/marketplace/apps`, { signal });
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as MarketplaceApp[]) : [];
  } catch {
    return [];
  }
}
