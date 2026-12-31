import {
  APP_URL,
  BillingConfig,
  DEFAULT_BILLING_CONFIG,
  DEFAULT_MCP_INFO,
  DEFAULT_PRESETS,
  MarketplaceApp,
  McpInfoResponse,
  PresetConfig,
  PresetId,
  SandboxObject,
  AuditScorecard,
} from './coreConfig';

export interface SandboxAnalyzeResponse {
  preset: PresetId | string;
  scene_description: string;
  objects: SandboxObject[];
  scorecard?: AuditScorecard;
  elapsed_ms: number;
  sandbox_remaining?: number;
}

export class SandboxRateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SandboxRateLimitError';
  }
}

export const MAX_SANDBOX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB client validation

export function fileToBase64DataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read selected image.'));
    reader.readAsDataURL(file);
  });
}

export async function analyzeSandboxPhoto(
  imageBase64: string,
  preset: PresetId = 'safety_ppe'
): Promise<SandboxAnalyzeResponse> {
  const response = await fetch(`${APP_URL}/api/sandbox/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_base64: imageBase64,
      preset,
    }),
  });

  if (response.status === 429) {
    let detail = 'Hourly free sandbox limit reached (5 runs/hour). Start a free account for 50 monthly runs & 50 MB videos.';
    try {
      const errData = (await response.json()) as { detail?: string };
      if (errData?.detail) detail = errData.detail;
    } catch {
      // keep default detail
    }
    throw new SandboxRateLimitError(detail);
  }

  if (!response.ok) {
    let detail = `Sandbox request failed (${response.status}).`;
    try {
      const errData = (await response.json()) as { detail?: string };
      if (errData?.detail) detail = errData.detail;
    } catch {
      // keep default detail
    }
    throw new Error(detail);
  }

  const data = (await response.json()) as SandboxAnalyzeResponse;
  return {
    preset: data.preset || preset,
    scene_description: data.scene_description || 'Visual analysis complete.',
    objects: Array.isArray(data.objects) ? data.objects : [],
    scorecard: data.scorecard,
    elapsed_ms: typeof data.elapsed_ms === 'number' ? data.elapsed_ms : 1650,
    sandbox_remaining: data.sandbox_remaining,
  };
}

export async function fetchBillingConfig(signal?: AbortSignal): Promise<BillingConfig> {
  try {
    const res = await fetch(`${APP_URL}/api/billing/config`, { signal });
    if (!res.ok) return DEFAULT_BILLING_CONFIG;
    const data = (await res.json()) as Partial<BillingConfig>;
    return {
      stripe_enabled: data.stripe_enabled ?? DEFAULT_BILLING_CONFIG.stripe_enabled,
      paystack_enabled: data.paystack_enabled ?? DEFAULT_BILLING_CONFIG.paystack_enabled,
      prices: {
        pro: data.prices?.pro ?? DEFAULT_BILLING_CONFIG.prices.pro,
        enterprise: data.prices?.enterprise ?? DEFAULT_BILLING_CONFIG.prices.enterprise,
        business: data.prices?.business ?? data.prices?.enterprise ?? DEFAULT_BILLING_CONFIG.prices.business,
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

export async function fetchPresets(signal?: AbortSignal): Promise<Record<PresetId, PresetConfig>> {
  try {
    const res = await fetch(`${APP_URL}/api/presets`, { signal });
    if (!res.ok) return DEFAULT_PRESETS;
    const data = (await res.json()) as { presets?: Partial<Record<PresetId, PresetConfig>> };
    if (!data?.presets) return DEFAULT_PRESETS;
    return {
      ...DEFAULT_PRESETS,
      ...data.presets,
    };
  } catch {
    return DEFAULT_PRESETS;
  }
}

export async function fetchMcpInfo(signal?: AbortSignal): Promise<McpInfoResponse> {
  try {
    const res = await fetch(`${APP_URL}/api/mcp/info`, { signal });
    if (!res.ok) return DEFAULT_MCP_INFO;
    const data = (await res.json()) as Partial<McpInfoResponse>;
    return {
      name: data.name || DEFAULT_MCP_INFO.name,
      version: data.version || DEFAULT_MCP_INFO.version,
      protocolVersion: data.protocolVersion || DEFAULT_MCP_INFO.protocolVersion,
      transport: data.transport || DEFAULT_MCP_INFO.transport,
      endpoint: data.endpoint || DEFAULT_MCP_INFO.endpoint,
      auth_header: data.auth_header || DEFAULT_MCP_INFO.auth_header,
      tool_count: data.tool_count || (data.tools?.length ?? DEFAULT_MCP_INFO.tool_count),
      tools: Array.isArray(data.tools) && data.tools.length > 0 ? data.tools : DEFAULT_MCP_INFO.tools,
    };
  } catch {
    return DEFAULT_MCP_INFO;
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
