export const APP_URL = (
  import.meta.env.VITE_APP_URL ||
  'https://starnetwork-coreworldmodel.hf.space'
).replace(/\/+$/, '');

export const LINKS = {
  signup: `${APP_URL}/login?mode=signup`,
  login: `${APP_URL}/login`,
  studio: `${APP_URL}/app?tab=analyze`,
  memory: `${APP_URL}/app?tab=memory`,
  chat: `${APP_URL}/app?tab=chat`,
  reports: `${APP_URL}/app?tab=reports`,
  developers: `${APP_URL}/app?tab=developers`,
  billing: `${APP_URL}/app?tab=billing`,
  docs: `${APP_URL}/docs`,
  pricing: `${APP_URL}/pricing`,
  apps: `${APP_URL}/apps`,
  report: (slug: string) => `${APP_URL}/r/${slug}`,
  privacy: `${APP_URL}/privacy`,
  terms: `${APP_URL}/terms`,
} as const;

export type PresetId =
  | 'general'
  | 'security_cctv'
  | 'retail_inventory'
  | 'safety_ppe'
  | 'property_inspection';

export interface PresetConfig {
  name: string;
  short: string;
  detect_focus: string;
  scene_focus: string;
  video_focus: string;
}

export interface SandboxObject {
  id: string;
  label: string;
  confidence: number;
  bbox: [number, number, number, number]; // normalized [x1, y1, x2, y2]
  cascade_risk?: number;
  persistence?: number;
  track_id?: string;
  note?: string;
}

export interface SpatialRelation {
  from: string;
  to: string;
  label: string;
  risk?: number;
}

export interface TimelinePoint {
  timeSec: number;
  timeLabel: string;
  risk: number; // 0..100
  event?: string;
  highlightIds?: string[];
}

export interface AuditScorecard {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | string;
  risk_level: 'low' | 'elevated' | 'high' | 'critical' | string;
  action_items: string[];
}

export interface DemoScenario {
  id: 'warehouse-ppe' | 'cctv-perimeter' | 'retail-shelf';
  preset: PresetId;
  shortLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  clipMeta: string;
  elapsedMs: number;
  stabilityPct: number;
  alertText: string;
  cascadeRiskPct: number;
  sceneDescription: string;
  objects: SandboxObject[];
  relations: SpatialRelation[];
  timeline: TimelinePoint[];
  scorecard: AuditScorecard;
  odinQuestion: string;
  odinAnswer: string;
  odinFollowUps: { q: string; a: string }[];
  sampleSlug: string;
}

export interface BillingConfig {
  stripe_enabled: boolean;
  paystack_enabled: boolean;
  prices: {
    pro: { USD: number; NGN: number };
    enterprise: { USD: number; NGN: number };
    business: { USD: number; NGN: number };
  };
  credit_packs: {
    pack_100: {
      id: string;
      name: string;
      credits: number;
      USD: number;
      NGN: number;
      description: string;
    };
    pack_350: {
      id: string;
      name: string;
      credits: number;
      USD: number;
      NGN: number;
      description: string;
    };
  };
}

export interface McpToolSpec {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
}

export interface McpInfoResponse {
  name: string;
  version: string;
  protocolVersion: string;
  transport: string;
  endpoint: string;
  auth_header: string;
  tool_count: number;
  tools: McpToolSpec[];
}

export interface MarketplaceApp {
  id: string;
  name: string;
  developer: string;
  description: string;
  icon_name?: string;
  bg_class?: string;
  color_class?: string;
  external_link?: string;
  tags: string[];
}

export const DEFAULT_BILLING_CONFIG: BillingConfig = {
  stripe_enabled: true,
  paystack_enabled: true,
  prices: {
    pro: { USD: 49, NGN: 69000 },
    enterprise: { USD: 149, NGN: 220000 },
    business: { USD: 149, NGN: 220000 },
  },
  credit_packs: {
    pack_100: {
      id: 'pack_100',
      name: 'Audit Pack 100',
      credits: 100,
      USD: 19,
      NGN: 29000,
      description: '100 image or video audit credits. Never expire.',
    },
    pack_350: {
      id: 'pack_350',
      name: 'Studio Pack 350',
      credits: 350,
      USD: 49,
      NGN: 75000,
      description: '350 image or video audit credits + unbranded PDF & batch exports.',
    },
  },
};

export const DEFAULT_PRESETS: Record<PresetId, PresetConfig> = {
  general: {
    name: 'General Visual Memory',
    short: 'General',
    detect_focus: 'Track all salient physical objects, persistent identities, and spatial relationships.',
    scene_focus: 'Generate a grounded scene state summary with persistent kernel IDs.',
    video_focus: 'Track multi-object trajectories and relational transitions across frames.',
  },
  security_cctv: {
    name: 'Security & CCTV Incident Audit',
    short: 'Security & CCTV',
    detect_focus:
      'Prioritize people, faces/silhouettes, vehicles, license-plate zones, bags/packages, gates/doors, entryways, and any suspicious or unattended objects.',
    scene_focus:
      'Write as a concise security incident log: note headcount, entry/exit activity, vehicles, unattended items, lighting/visibility, and any perimeter anomaly.',
    video_focus:
      'Write as a chronological security incident briefing: note individuals, vehicles, movement paths, entry/exit events, lingering/loitering, and potential anomalies.',
  },
  retail_inventory: {
    name: 'Retail Shelf & Warehouse Inventory',
    short: 'Retail & Stock',
    detect_focus:
      'Prioritize shelf sections, product rows, stock gaps/empty facings, pallets, cardboard boxes, crates, signage, displays, and checkout/aisle activity.',
    scene_focus:
      'Write as a retail/warehouse stock audit: note shelf fullness, visible out-of-stock gaps, display orderliness, pallet/box counts, and any misplaced or damaged stock.',
    video_focus:
      'Write as a store/warehouse walkthrough audit: summarize stock density, empty shelf zones, pallet/inventory movement, aisle congestion, and operational observations.',
  },
  safety_ppe: {
    name: 'Workplace Safety & PPE Compliance',
    short: 'Safety & PPE',
    detect_focus:
      'Prioritize workers/people, hard hats/helmets, high-visibility safety vests, gloves, safety cones/barriers, forklifts, ladders, heavy machinery, and floor hazards.',
    scene_focus:
      'Write as an EHS safety compliance check: explicitly note whether visible personnel appear to wear PPE (hard hat, hi-vis vest), proximity to equipment/vehicles, and any visible workplace hazards.',
    video_focus:
      'Write as a chronological EHS safety audit: note worker movements, visible PPE presence or absence, vehicle/machinery proximity, and potential safety or cascade hazards.',
  },
  property_inspection: {
    name: 'Property & Claims Inspection',
    short: 'Property & Claims',
    detect_focus:
      'Prioritize structural surfaces, vehicles/panels, cracks, dents, scratches, stains/water marks, fixtures, appliances, furniture, roofs, and condition indicators.',
    scene_focus:
      'Write as an objective inspection & claims adjuster summary: note asset condition, visible damage, wear, leaks, obstructions, and overall state without speculating on cause.',
    video_focus:
      'Write as a structured walkthrough inspection report: detail room/exterior or vehicle condition, notable defects or damage zones, and key assets recorded.',
  },
};

export const DEFAULT_MCP_INFO: McpInfoResponse = {
  name: 'core-visual-memory',
  version: '2.0.0',
  protocolVersion: '2024-11-05',
  transport: 'streamable-http',
  endpoint: '/api/mcp',
  auth_header: 'Authorization: Bearer core_YOUR_API_KEY',
  tool_count: 6,
  tools: [
    {
      name: 'core_list_presets',
      description:
        "List CORE's 5 industry visual audit presets (general, security_cctv, retail_inventory, safety_ppe, property_inspection) and their inspection focus.",
    },
    {
      name: 'core_search_memory',
      description:
        "Perform semantic text or cross-modal visual search across the authenticated user's persistent visual memory (KernelPool).",
    },
    {
      name: 'core_list_objects',
      description:
        'List stored persistent visual memory objects (ObjectKernels) for the authenticated user, with optional case-insensitive label filtering.',
    },
    {
      name: 'core_chat_memory',
      description:
        "Ask ODIN (CORE's Visual Memory Assistant) a question grounded in the authenticated user's stored visual memory from uploaded images and videos.",
    },
    {
      name: 'core_list_watch_rules',
      description:
        "List the authenticated user's autonomous watch rules and recent webhook alert triggers.",
    },
    {
      name: 'core_create_audit_report',
      description:
        'Save a structured executive visual audit report and return its shareable public /r/:slug link.',
    },
  ],
};

export const MCP_TOOL_EXAMPLES: Record<
  string,
  { request: Record<string, unknown>; response: Record<string, unknown> }
> = {
  core_search_memory: {
    request: {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'core_search_memory',
        arguments: {
          query: 'forklift near worker without hard hat',
          mode: 'text',
          top_k: 5,
        },
      },
    },
    response: {
      jsonrpc: '2.0',
      id: 1,
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                matches: [
                  {
                    kernel_id: 'krn_8f2a9c',
                    label: 'warehouse worker (no hard hat)',
                    similarity: 0.94,
                    persistence: 0.88,
                    cascade_risk: 0.74,
                    last_seen: '2026-12-31T11:42:14Z',
                  },
                  {
                    kernel_id: 'krn_3c11d0',
                    label: 'electric counterbalance forklift',
                    similarity: 0.91,
                    persistence: 0.96,
                    cascade_risk: 0.68,
                    last_seen: '2026-12-31T11:42:14Z',
                  },
                ],
                pool_size: 412,
              },
              null,
              2
            ),
          },
        ],
      },
    },
  },
  core_list_presets: {
    request: {
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'core_list_presets',
        arguments: {},
      },
    },
    response: {
      jsonrpc: '2.0',
      id: 2,
      result: {
        presets: [
          'general',
          'security_cctv',
          'retail_inventory',
          'safety_ppe',
          'property_inspection',
        ],
        count: 5,
      },
    },
  },
  core_list_objects: {
    request: {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'core_list_objects',
        arguments: {
          limit: 10,
          filter_label: 'forklift',
        },
      },
    },
    response: {
      jsonrpc: '2.0',
      id: 3,
      result: {
        count: 2,
        objects: [
          {
            id: 'krn_3c11d0',
            label: 'electric counterbalance forklift',
            confidence: 0.97,
            persistence: 0.96,
            cascade_risk: 0.68,
          },
          {
            id: 'krn_7a04e1',
            label: 'reach truck bay 2',
            confidence: 0.93,
            persistence: 0.91,
            cascade_risk: 0.14,
          },
        ],
      },
    },
  },
  core_chat_memory: {
    request: {
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'core_chat_memory',
        arguments: {
          query: 'Did anyone enter the forklift lane without full PPE?',
          session_id: 'ehs_shift_audit_04',
        },
      },
    },
    response: {
      jsonrpc: '2.0',
      id: 4,
      result: {
        assistant: 'ODIN',
        answer:
          'Yes. At 00:14 in Warehouse Bay 4, operator #krn_8f2a9c entered the active reversing corridor wearing a hi-vis vest without a hard hat within 1.8m of forklift #krn_3c11d0 (Cascade Risk 74%).',
        grounded_kernels: ['krn_8f2a9c', 'krn_3c11d0'],
      },
    },
  },
  core_list_watch_rules: {
    request: {
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'core_list_watch_rules',
        arguments: {
          events_limit: 5,
        },
      },
    },
    response: {
      jsonrpc: '2.0',
      id: 5,
      result: {
        rules: [
          {
            id: 'wr_ppe_01',
            name: 'PPE Missing Watcher',
            preset: 'safety_ppe',
            webhook_target: 'Slack #ehs-alerts',
            active: true,
          },
        ],
        recent_events: [
          {
            event: 'watch_rule.triggered',
            rule_name: 'PPE Missing Watcher',
            signature_verified: true,
            timestamp: '2026-12-31T11:42:16Z',
          },
        ],
      },
    },
  },
  core_create_audit_report: {
    request: {
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: {
        name: 'core_create_audit_report',
        arguments: {
          title: 'Warehouse Bay 4 — Safety & PPE Audit',
          preset: 'safety_ppe',
          media_type: 'video',
          summary: 'Score 84/100 (Grade B). 1 hard-hat compliance violation logged at 00:14.',
          is_public: true,
        },
      },
    },
    response: {
      jsonrpc: '2.0',
      id: 6,
      result: {
        report_id: 'rpt_90e4b1',
        slug: 'bay4-ppe-audit-84b',
        public_url: `${APP_URL}/r/bay4-ppe-audit-84b`,
        pdf_ready: true,
      },
    },
  },
};

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'warehouse-ppe',
    preset: 'safety_ppe',
    shortLabel: 'Safety & PPE',
    badge: 'EHS Compliance',
    title: 'Warehouse Bay 4 — Safety & PPE Audit',
    subtitle: 'Reversing forklift corridor · Active operator tracking',
    clipMeta: '24s clip · 12.4s analysis · 84% stability',
    elapsedMs: 12400,
    stabilityPct: 84,
    alertText: 'PPE Compliance Flag: Operator near reversing forklift without hard hat (00:14)',
    cascadeRiskPct: 74,
    sceneDescription:
      'Active loading bay walkthrough captured 1 electric counterbalance forklift reversing into Lane 4 while 2 warehouse operators cross the safety boundary. Operator B lacks a hard hat within 1.8m of the counterweight zone; hazard cones partially delimit the eastern boundary.',
    objects: [
      {
        id: 'obj_forklift',
        track_id: 'KRN-104',
        label: 'electric counterbalance forklift',
        confidence: 0.97,
        persistence: 0.96,
        cascade_risk: 0.68,
        bbox: [0.09, 0.30, 0.43, 0.80],
        note: 'Reversing into Bay 4 at 00:08–00:18 · Mast elevated 0.4m',
      },
      {
        id: 'obj_worker_noppe',
        track_id: 'KRN-209',
        label: 'warehouse worker (no hard hat)',
        confidence: 0.94,
        persistence: 0.86,
        cascade_risk: 0.74,
        bbox: [0.51, 0.33, 0.66, 0.82],
        note: 'Hi-vis vest detected · Hard hat absent · 1.8m from forklift path',
      },
      {
        id: 'obj_worker_ppe',
        track_id: 'KRN-212',
        label: 'operator (full PPE)',
        confidence: 0.95,
        persistence: 0.93,
        cascade_risk: 0.16,
        bbox: [0.74, 0.37, 0.86, 0.80],
        note: 'Hard hat + hi-vis vest verified outside vehicle corridor',
      },
      {
        id: 'obj_pallet',
        track_id: 'KRN-318',
        label: 'stacked pallet load',
        confidence: 0.92,
        persistence: 0.98,
        cascade_risk: 0.22,
        bbox: [0.16, 0.14, 0.38, 0.31],
        note: 'Shrink-wrapped carton stack on Bay 4 rack',
      },
    ],
    relations: [
      { from: 'obj_forklift', to: 'obj_worker_noppe', label: 'proximity · 74% risk', risk: 0.74 },
      { from: 'obj_worker_noppe', to: 'obj_worker_ppe', label: 'co-present · bay 4', risk: 0.18 },
      { from: 'obj_forklift', to: 'obj_pallet', label: 'approaching load', risk: 0.32 },
    ],
    timeline: [
      { timeSec: 0, timeLabel: '00:00', risk: 14, event: 'Bay 4 corridor clear' },
      { timeSec: 4, timeLabel: '00:04', risk: 22, event: 'Operators enter eastern walkway' },
      { timeSec: 8, timeLabel: '00:08', risk: 46, event: 'Forklift enters bay', highlightIds: ['obj_forklift'] },
      { timeSec: 11, timeLabel: '00:11', risk: 58, event: 'Distance narrowing (<3m)', highlightIds: ['obj_forklift', 'obj_worker_noppe'] },
      { timeSec: 14, timeLabel: '00:14', risk: 74, event: 'PPE & proximity alert', highlightIds: ['obj_worker_noppe', 'obj_forklift'] },
      { timeSec: 18, timeLabel: '00:18', risk: 42, event: 'Operator steps behind cone line', highlightIds: ['obj_worker_noppe'] },
      { timeSec: 22, timeLabel: '00:22', risk: 18, event: 'Aisle cleared', highlightIds: ['obj_worker_ppe'] },
    ],
    scorecard: {
      score: 84,
      grade: 'B',
      risk_level: 'elevated',
      action_items: [
        'Enforce hard hat verification prior to entering active forklift Bay 4 corridor.',
        'Enable automated PPE Missing Watcher webhook to Slack #ehs-floor-ops.',
      ],
    },
    odinQuestion: 'Did anyone enter the forklift lane without full PPE?',
    odinAnswer:
      'Yes — at 00:14, warehouse worker KRN-209 entered the active Bay 4 forklift corridor wearing a hi-vis vest without a hard hat (94% confidence, 74% Cascade Risk) while forklift KRN-104 was reversing.',
    odinFollowUps: [
      {
        q: 'Which watch rule would catch this automatically?',
        a: 'PPE Missing Watcher (preset: safety_ppe) fires an HMAC-signed webhook to Slack, Zapier, or n8n whenever a person without hard hat enters proximity of machinery.',
      },
    ],
    sampleSlug: 'bay4-safety-ppe-audit',
  },
  {
    id: 'cctv-perimeter',
    preset: 'security_cctv',
    shortLabel: 'Security & CCTV',
    badge: 'Security',
    title: 'North Loading Gate — CCTV Incident Log',
    subtitle: 'After-hours perimeter camera · Stationary object & vehicle tracking',
    clipMeta: '18s dusk clip · 10.9s analysis · 79% stability',
    elapsedMs: 10900,
    stabilityPct: 79,
    alertText: 'Unattended Package: Dark duffel bag stationary near service door > 9s (00:09)',
    cascadeRiskPct: 69,
    sceneDescription:
      'Low-light dusk perimeter feed records a white cargo van idling near the North Loading Gate while an individual approaches the recessed service door and leaves a dark duffel bag stationary for over 9 seconds before departing frame west.',
    objects: [
      {
        id: 'obj_van',
        track_id: 'KRN-410',
        label: 'white cargo van (idling)',
        confidence: 0.96,
        persistence: 0.94,
        cascade_risk: 0.45,
        bbox: [0.06, 0.34, 0.40, 0.74],
        note: 'Rear plate zone partially occluded · Headlights active',
      },
      {
        id: 'obj_bag',
        track_id: 'KRN-417',
        label: 'unattended dark duffel bag',
        confidence: 0.91,
        persistence: 0.89,
        cascade_risk: 0.69,
        bbox: [0.57, 0.62, 0.69, 0.79],
        note: 'Stationary near service door > 9.4s · Owner departed frame',
      },
      {
        id: 'obj_person',
        track_id: 'KRN-412',
        label: 'unidentified person (hoodie)',
        confidence: 0.89,
        persistence: 0.78,
        cascade_risk: 0.62,
        bbox: [0.73, 0.28, 0.86, 0.76],
        note: 'Moved from service door toward western gate exit at 00:13',
      },
      {
        id: 'obj_door',
        track_id: 'KRN-401',
        label: 'north service entryway',
        confidence: 0.98,
        persistence: 0.99,
        cascade_risk: 0.12,
        bbox: [0.47, 0.18, 0.65, 0.72],
        note: 'Perimeter access point · Door sensor closed',
      },
    ],
    relations: [
      { from: 'obj_bag', to: 'obj_door', label: 'unattended · 69% risk', risk: 0.69 },
      { from: 'obj_person', to: 'obj_bag', label: 'dropped & departed', risk: 0.62 },
      { from: 'obj_van', to: 'obj_person', label: 'arrival vehicle', risk: 0.45 },
    ],
    timeline: [
      { timeSec: 0, timeLabel: '00:00', risk: 15, event: 'Gate quiet — dusk baseline' },
      { timeSec: 3, timeLabel: '00:03', risk: 34, event: 'Cargo van pulls up to gate', highlightIds: ['obj_van'] },
      { timeSec: 6, timeLabel: '00:06', risk: 48, event: 'Person approaches service door', highlightIds: ['obj_person', 'obj_door'] },
      { timeSec: 9, timeLabel: '00:09', risk: 69, event: 'Unattended bag threshold (>9s)', highlightIds: ['obj_bag', 'obj_door'] },
      { timeSec: 13, timeLabel: '00:13', risk: 64, event: 'Subject departs toward west gate', highlightIds: ['obj_person'] },
      { timeSec: 18, timeLabel: '00:18', risk: 58, event: 'Bag remains stationary — dispatch alert', highlightIds: ['obj_bag'] },
    ],
    scorecard: {
      score: 76,
      grade: 'C',
      risk_level: 'high',
      action_items: [
        'Dispatch security officer to inspect unattended duffel bag at North Service Door.',
        'Archive signed incident PDF and cross-search cargo van KRN-410 across prior 7 days.',
      ],
    },
    odinQuestion: 'What happened near the service door and what vehicle was involved?',
    odinAnswer:
      'At 00:03 a white cargo van (KRN-410) pulled up to the North Loading Gate. An individual (KRN-412) placed a dark duffel bag (KRN-417) against the north service door at 00:06 and exited frame west; the bag remained unattended past the 9s alert threshold (Cascade Risk 69%).',
    odinFollowUps: [
      {
        q: 'Has this white cargo van appeared in earlier footage?',
        a: 'Running visual similarity search across your isolated KernelPool matches KRN-410 in 180ms without re-uploading raw clips.',
      },
    ],
    sampleSlug: 'north-gate-cctv-log',
  },
  {
    id: 'retail-shelf',
    preset: 'retail_inventory',
    shortLabel: 'Retail & Stock',
    badge: 'Operations',
    title: 'Aisle 7 Beverage Bay — Stockout Audit',
    subtitle: 'Planogram fullness check · Shelf facing & gap detection',
    clipMeta: 'Walkthrough frame · 2.1s analysis · 95% stability',
    elapsedMs: 2100,
    stabilityPct: 95,
    alertText: 'Stockout Detected: Eye-level middle shelf facing below 35% inventory',
    cascadeRiskPct: 62,
    sceneDescription:
      'Store walkthrough frame across Aisle 7 Beverage Bay shows top and bottom tiers stocked above 85% density, while the eye-level middle shelf section has a 65% empty facing gap requiring immediate replenishment. Endcap floor display remains neatly aligned.',
    objects: [
      {
        id: 'obj_top_shelf',
        track_id: 'KRN-701',
        label: 'upper beverage facing (92% full)',
        confidence: 0.96,
        persistence: 0.98,
        cascade_risk: 0.08,
        bbox: [0.10, 0.14, 0.64, 0.34],
        note: '24 facings intact · Labels front-aligned',
      },
      {
        id: 'obj_gap',
        track_id: 'KRN-704',
        label: 'eye-level stockout gap (<35%)',
        confidence: 0.95,
        persistence: 0.95,
        cascade_risk: 0.62,
        bbox: [0.10, 0.37, 0.64, 0.58],
        note: 'High-velocity SKU depleted · 11 empty facings detected',
      },
      {
        id: 'obj_bottom_shelf',
        track_id: 'KRN-708',
        label: 'lower multipack tier (88% full)',
        confidence: 0.94,
        persistence: 0.97,
        cascade_risk: 0.14,
        bbox: [0.10, 0.61, 0.64, 0.84],
        note: 'Bulk 12-packs stocked · Minor misalignment right edge',
      },
      {
        id: 'obj_pallet_disp',
        track_id: 'KRN-715',
        label: 'promotional endcap display',
        confidence: 0.93,
        persistence: 0.96,
        cascade_risk: 0.11,
        bbox: [0.69, 0.28, 0.92, 0.84],
        note: 'Signage clear · 18 cases stacked cleanly',
      },
    ],
    relations: [
      { from: 'obj_gap', to: 'obj_top_shelf', label: 'below · high-velocity zone', risk: 0.62 },
      { from: 'obj_gap', to: 'obj_pallet_disp', label: 'restock source nearby', risk: 0.22 },
    ],
    timeline: [
      { timeSec: 0, timeLabel: '00:00', risk: 12, event: 'Aisle 7 entry scan' },
      { timeSec: 4, timeLabel: '00:04', risk: 19, event: 'Upper tier verified (92% full)', highlightIds: ['obj_top_shelf'] },
      { timeSec: 9, timeLabel: '00:09', risk: 62, event: 'Middle shelf stockout gap (<35%)', highlightIds: ['obj_gap'] },
      { timeSec: 15, timeLabel: '00:15', risk: 24, event: 'Lower multipacks verified (88%)', highlightIds: ['obj_bottom_shelf'] },
      { timeSec: 22, timeLabel: '00:22', risk: 14, event: 'Endcap count logged (18 cases)', highlightIds: ['obj_pallet_disp'] },
    ],
    scorecard: {
      score: 88,
      grade: 'B',
      risk_level: 'elevated',
      action_items: [
        'Replenish Aisle 7 eye-level middle shelf (currently below 35% facing threshold).',
        'Export multi-sheet Excel inventory workbook for regional store replenishment log.',
      ],
    },
    odinQuestion: 'Which shelf section needs immediate restocking?',
    odinAnswer:
      'The eye-level middle shelf in Aisle 7 Beverage Bay (KRN-704) has dropped below 35% facing capacity with 11 empty facings. Top (92%) and bottom (88%) tiers remain healthy.',
    odinFollowUps: [
      {
        q: 'Can we audit 30 aisle photos at once?',
        a: 'Yes — Pro & Business support 30-photo batch inspection with clickable per-photo thumbnails, combined inventory bar charts, and Excel export.',
      },
    ],
    sampleSlug: 'aisle7-beverage-stockout',
  },
];

export const CODE_SNIPPETS = {
  mcpConfig: `{
  "mcpServers": {
    "core-visual-memory": {
      "url": "${APP_URL}/api/mcp",
      "headers": {
        "Authorization": "Bearer core_YOUR_API_KEY"
      }
    }
  }
}`,
  curlVideo: `curl -X POST "${APP_URL}/api/predict/video" \\
  -H "Authorization: Bearer core_YOUR_API_KEY" \\
  -F "file=@warehouse_bay4.mp4" \\
  -F "preset=safety_ppe" \\
  -F "async_job=true"

# Poll async tracking result (~12s average):
curl "${APP_URL}/api/jobs/job_9f21c8" \\
  -H "Authorization: Bearer core_YOUR_API_KEY"`,
  pythonSdk: `import requests

CORE_URL = "${APP_URL}"
HEADERS = {"Authorization": "Bearer core_YOUR_API_KEY"}

def search_visual_memory(query: str, top_k: int = 5):
    res = requests.post(
        f"{CORE_URL}/api/memory/search",
        headers=HEADERS,
        json={"query": query, "mode": "text", "top_k": top_k},
        timeout=15,
    )
    return res.json()

def run_video_audit(video_path: str, preset: str = "safety_ppe"):
    with open(video_path, "rb") as f:
        res = requests.post(
            f"{CORE_URL}/api/predict/video",
            headers=HEADERS,
            files={"file": f},
            data={"preset": preset, "async_job": "true"},
            timeout=30,
        )
    return res.json()`,
  webhook: `// Headers:
// X-CORE-Event: watch_rule.triggered
// X-CORE-Signature: sha256=9c4f1d2e8a7b6c5012e94a8b0f7e3c1a...

{
  "event": "watch_rule.triggered",
  "rule_name": "PPE Missing Watcher",
  "preset": "safety_ppe",
  "media_type": "video",
  "text": "[CORE Alert] PPE Missing Watcher: detected 1 match(es) (warehouse worker (no hard hat)) in video.",
  "matches": [
    {
      "label": "warehouse worker (no hard hat)",
      "confidence": 0.93,
      "cascade_risk": 0.68
    }
  ]
}`,
} as const;

export interface VerticalSolution {
  id: Exclude<PresetId, 'general'>;
  tabLabel: string;
  badge: string;
  headline: string;
  summary: string;
  watcherName: string;
  watcherChannel: string;
  scorecard: AuditScorecard;
  odinQ: string;
  odinA: string;
  deliverables: string[];
}

export const VERTICAL_SOLUTIONS: VerticalSolution[] = [
  {
    id: 'security_cctv',
    tabLabel: 'Security & CCTV',
    badge: 'Security',
    headline: 'Perimeter entries, unattended bags, and chronological CCTV incident logs.',
    summary:
      'Turn raw security exports into timestamped incident briefings with persistent vehicle and subject tracking across dusk, occlusion, and camera handoffs.',
    watcherName: 'After-Hours Vehicle & Bag Watcher',
    watcherChannel: 'Slack / PagerDuty / n8n Webhook',
    scorecard: {
      score: 76,
      grade: 'C',
      risk_level: 'high',
      action_items: [
        'Verify unattended dark duffel bag stationary >9s at North Loading Gate.',
        'Cross-query idling white cargo van across 7-day Visual Memory Vault.',
      ],
    },
    odinQ: 'Did any vehicle idle near the north gate after 21:00 and leave an object behind?',
    odinA:
      'Yes. White cargo van KRN-410 idled at 21:14 while subject KRN-412 left a dark duffel bag by the service door (stationary >9s, Cascade Risk 69%).',
    deliverables: ['Chronological incident timeline', 'Signed Executive PDF + /r/:slug link', 'Unattended object watcher'],
  },
  {
    id: 'retail_inventory',
    tabLabel: 'Retail & Warehouse Stock',
    badge: 'Operations',
    headline: 'Shelf fullness, out-of-stock gaps, pallet counts, and aisle movement.',
    summary:
      'Audit store aisles or warehouse racks from walkthrough clips or 30-photo inspection batches with automated facing counts and multi-sheet Excel exports.',
    watcherName: 'Shelf Stockout Watcher',
    watcherChannel: 'Slack / Zapier / ERP Webhook',
    scorecard: {
      score: 88,
      grade: 'B',
      risk_level: 'elevated',
      action_items: [
        'Replenish eye-level Beverage Bay facing (dropped below 35% threshold).',
        'Schedule restock pull from endcap reserve (18 cases verified on hand).',
      ],
    },
    odinQ: 'Which aisle bays dropped below 40% shelf density during today’s walkthrough?',
    odinA:
      'Aisle 7 middle eye-level tier (KRN-704) measured 32% full with 11 empty facings; Aisles 4–6 remain above 86% density.',
    deliverables: ['30-photo batch thumbnail audit', 'Multi-sheet Excel inventory workbook', 'Stockout threshold alerts'],
  },
  {
    id: 'safety_ppe',
    tabLabel: 'Workplace Safety & PPE',
    badge: 'EHS Compliance',
    headline: 'Hard hats, hi-vis vests, forklift proximity, and floor hazard flags.',
    summary:
      'Surface near-misses before incidents happen. CORE pairs PPE checks with spatial proximity vectors and Cascade Risk alerts for EHS teams.',
    watcherName: 'PPE Missing Watcher',
    watcherChannel: 'Slack #ehs-alerts / n8n / Make',
    scorecard: {
      score: 84,
      grade: 'B',
      risk_level: 'elevated',
      action_items: [
        'Flag hard hat compliance breach near reversing forklift in Bay 4 (00:14).',
        'Reposition eastern safety cone boundary to widen pedestrian buffer.',
      ],
    },
    odinQ: 'Summarize every PPE violation and forklift proximity event from Bay 4.',
    odinA:
      '1 elevation logged at 00:14: operator KRN-209 entered reversing forklift KRN-104’s 1.8m perimeter without a hard hat (Cascade Risk 74%).',
    deliverables: ['Burned-in bounding-box PDF report', 'Temporal risk timeline scrubber', 'Real-time EHS watcher alerts'],
  },
  {
    id: 'property_inspection',
    tabLabel: 'Property & Claims Inspection',
    badge: 'Inspection',
    headline: 'Damage evidence, surface defects, asset condition, and adjuster PDFs.',
    summary:
      'Upload up to 30 property or vehicle inspection photos at once. Generate objective defect inventories, custom-branded adjuster PDFs, and client share links.',
    watcherName: 'Structural Defect & Water-Stain Flag',
    watcherChannel: 'Claims CRM / Zapier / Webhook',
    scorecard: {
      score: 81,
      grade: 'B',
      risk_level: 'elevated',
      action_items: [
        'Document roof flashing moisture stain & drywall hairline crack in Unit 3B.',
        'Share unbranded client inspection report link (/r/claim-3b-inspect).',
      ],
    },
    odinQ: 'List all water damage and exterior surface defects found across the 24 uploaded photos.',
    odinA:
      'Detected 3 moisture stains along the north ceiling beam (photos #04, #07, #11), 1 gutter separation (#14), and hairline exterior stucco cracking (#19).',
    deliverables: ['30-photo batch evidence board', 'Custom-branded adjuster PDF', 'Read-only client /r/:slug link'],
  },
];

export const CURATED_ARCHETYPES: MarketplaceApp[] = [
  {
    id: 'arch-cctv',
    name: 'SiteGuard CCTV Copilot',
    developer: 'Built on CORE Watch Rules + ODIN',
    description: 'Automated overnight gate logs & unattended bag Slack alerts across 12 warehouse cameras.',
    tags: ['security_cctv', 'Webhooks', 'PDF'],
  },
  {
    id: 'arch-mcp-agent',
    name: 'Claude & Cursor Spatial Agent',
    developer: 'Built on Native MCP (/api/mcp)',
    description: 'Queries persistent KernelPool visual history directly inside agent loops via JSON-RPC 2.0.',
    tags: ['MCP 2024-11-05', 'ODIN Chat', 'BYOK'],
  },
  {
    id: 'arch-retail',
    name: 'Planogram Pulse Auditor',
    developer: 'Built on Batch API + Excel Export',
    description: '30-photo store aisle audits compiling facing counts and stockout scorecards in seconds.',
    tags: ['retail_inventory', 'Batch 30', 'Excel'],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How does the 12-second async video tracking work and what file limits apply?',
    a: 'CORE runs a single-pass Layer 1 native pipeline (V2 OVIS + BoltzMind Persistence Physics with Kalman smoothing and Boltzmann decay) paired with Layer 2 VLM grounding. Async video jobs average ~12 seconds and return per-object tracks, spatial relation vectors, and a temporal risk timeline. The zero-signup sandbox accepts images up to 4 MB (5 runs/hr); free and paid accounts support 10 MB images, 50 MB videos, and up to 30 batch inspection photos per run.',
  },
  {
    q: 'Can we export unbranded PDF reports with our company name and share them with clients?',
    a: 'Yes. Sandbox accounts include watermarked PDF & Excel exports so you can inspect the format. Pro removes CORE watermarks and unlocks public read-only share links (/r/:slug) plus 30-photo batch exports. Business unlocks custom client organization headers and logos burned directly into your executive PDF reports alongside bounding-box evidence snapshots.',
  },
  {
    q: "How do I connect CORE's native MCP server (POST /api/mcp) to Claude Desktop, Cursor, or Antigravity?",
    a: 'Generate a core_ API key in the Developer Console and add a Streamable HTTP MCP server entry pointing to https://starnetwork-coreworldmodel.hf.space/api/mcp with header Authorization: Bearer core_YOUR_API_KEY. Your agent immediately discovers all 6 tools (core_list_presets, core_search_memory, core_list_objects, core_chat_memory, core_list_watch_rules, core_create_audit_report) over JSON-RPC 2.0 (protocolVersion 2024-11-05).',
  },
  {
    q: 'How does encrypted BYOK work for Gemini, OpenAI GPT-4o, and Qwen-VL?',
    a: 'CORE defaults to managed Gemini 2.5 Flash so you can start in zero seconds. On Pro and Business, you can store your own Gemini, OpenAI GPT-4o, or Alibaba Qwen-VL-Max API keys in our Fernet-encrypted BYOK Vault. Keys are encrypted at rest, never exposed back to the client, and run against your own provider quota.',
  },
  {
    q: 'Do prepaid Audit Credit Packs expire, and can we pay in NGN via Paystack or USD via Stripe?',
    a: 'Prepaid Audit Credit Packs (Audit Pack 100 at $19 / ₦29,000 and Studio Pack 350 at $49 / ₦75,000) never expire—use them whenever you need burst client audits, unbranded PDFs, or API prototyping. Billing supports Paystack (NGN, Africa & international cards) and Stripe (global USD cards).',
  },
  {
    q: 'Is visual memory isolated per account, and how do signed Slack/n8n Watch Webhooks secure payloads?',
    a: 'Every user receives an isolated KernelPool visual memory namespace—objects, thumbnails, scene graphs, and ODIN chat context are never shared across accounts. When an Autonomous Watch Rule triggers, CORE delivers a POST webhook with X-CORE-Event: watch_rule.triggered and an HMAC-SHA256 signature in X-CORE-Signature so Slack, Zapier, Make, and n8n endpoints can cryptographically verify every alert.',
  },
] as const;
