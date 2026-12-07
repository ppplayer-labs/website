import { isIP } from "node:net";

const DEFAULT_TRUSTED_PROXY_CIDRS = [
  "127.0.0.1/32",
  "::1/128",
  "10.0.1.6/32",
  "fd54:957b:38d4::6/128",
  "173.245.48.0/20",
  "103.21.244.0/22",
  "103.22.200.0/22",
  "103.31.4.0/22",
  "141.101.64.0/18",
  "108.162.192.0/18",
  "190.93.240.0/20",
  "188.114.96.0/20",
  "197.234.240.0/22",
  "198.41.128.0/17",
  "162.158.0.0/15",
  "104.16.0.0/13",
  "104.24.0.0/14",
  "172.64.0.0/13",
  "131.0.72.0/22",
  "2400:cb00::/32",
  "2606:4700::/32",
  "2803:f800::/32",
  "2405:b500::/32",
  "2405:8100::/32",
  "2a06:98c0::/29",
  "2c0f:f248::/32",
] as const;

type ParsedCidr =
  | { family: 4; network: number; mask: number }
  | { family: 6; groups: number[]; prefix: number };

type HeaderReader = {
  get(name: string): string | null | undefined;
};

function parseIpv4Int(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const num = Number(part);
    if (num < 0 || num > 255) return null;
    value = ((value << 8) | num) >>> 0;
  }
  return value >>> 0;
}

function parseIpv6Groups(ip: string): number[] | null {
  const zoneIdx = ip.indexOf("%");
  const raw = zoneIdx >= 0 ? ip.slice(0, zoneIdx) : ip;
  const halves = raw.split("::");
  if (halves.length > 2) return null;

  const parseSegment = (segment: string): number[] | null => {
    if (!segment) return [];
    const tokens = segment.split(":");
    const groups: number[] = [];
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      if (token.includes(".")) {
        if (i !== tokens.length - 1) return null;
        const v4 = parseIpv4Int(token);
        if (v4 === null) return null;
        groups.push((v4 >>> 16) & 0xffff, v4 & 0xffff);
      } else {
        if (!/^[0-9a-fA-F]{1,4}$/.test(token)) return null;
        groups.push(parseInt(token, 16));
      }
    }
    return groups;
  };

  const left = parseSegment(halves[0] || "");
  if (left === null) return null;
  if (halves.length === 1) return left.length === 8 ? left : null;

  const right = parseSegment(halves[1] || "");
  if (right === null) return null;
  const missing = 8 - (left.length + right.length);
  if (missing < 1) return null;
  return [...left, ...new Array<number>(missing).fill(0), ...right];
}

function formatIpv4FromInt(value: number): string {
  return [
    (value >>> 24) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ].join(".");
}

export function normalizeIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let token = raw.trim().replace(/^"+|"+$/g, "");
  if (!token) return null;

  if (token.startsWith("[")) {
    const close = token.indexOf("]");
    if (close <= 1) return null;
    token = token.slice(1, close);
  } else if (/^\d{1,3}(?:\.\d{1,3}){3}:\d+$/.test(token)) {
    token = token.slice(0, token.lastIndexOf(":"));
  }

  const version = isIP(token);
  if (version === 4) {
    const v4 = parseIpv4Int(token);
    return v4 === null ? null : formatIpv4FromInt(v4);
  }
  if (version === 6) {
    const groups = parseIpv6Groups(token);
    if (groups === null) return null;
    if (
      groups[0] === 0 &&
      groups[1] === 0 &&
      groups[2] === 0 &&
      groups[3] === 0 &&
      groups[4] === 0 &&
      groups[5] === 0xffff
    ) {
      return formatIpv4FromInt(((groups[6] << 16) | groups[7]) >>> 0);
    }
    return groups.map((g) => g.toString(16)).join(":");
  }
  return null;
}

function parseCidr(cidr: string): ParsedCidr | null {
  const trimmed = cidr.trim();
  if (!trimmed) return null;
  const slashIdx = trimmed.indexOf("/");
  const ipPart = slashIdx >= 0 ? trimmed.slice(0, slashIdx) : trimmed;
  const normalized = normalizeIp(ipPart);
  if (!normalized) return null;
  const version = isIP(normalized);
  if (version === 4) {
    const prefix = slashIdx >= 0 ? Number(trimmed.slice(slashIdx + 1)) : 32;
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;
    const addr = parseIpv4Int(normalized);
    if (addr === null) return null;
    const mask = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
    return { family: 4, network: (addr & mask) >>> 0, mask };
  }
  if (version === 6) {
    const prefix = slashIdx >= 0 ? Number(trimmed.slice(slashIdx + 1)) : 128;
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) return null;
    const groups = parseIpv6Groups(normalized);
    return groups === null ? null : { family: 6, groups, prefix };
  }
  return null;
}

function isTrustedProxyIp(ip: string, compiled: readonly ParsedCidr[]): boolean {
  const normalized = normalizeIp(ip);
  if (!normalized) return false;
  const version = isIP(normalized);
  if (version === 4) {
    const val = parseIpv4Int(normalized);
    return (
      val !== null &&
      compiled.some(
        (c) => c.family === 4 && ((val & c.mask) >>> 0) === c.network,
      )
    );
  }
  if (version === 6) {
    const groups = parseIpv6Groups(normalized);
    if (groups === null) return false;
    return compiled.some((c) => {
      if (c.family !== 6) return false;
      let rem = c.prefix;
      for (let i = 0; i < 8 && rem > 0; i += 1) {
        const bits = Math.min(16, rem);
        const mask = (0xffff << (16 - bits)) & 0xffff;
        if ((groups[i] & mask) !== (c.groups[i] & mask)) return false;
        rem -= bits;
      }
      return true;
    });
  }
  return false;
}

const DEFAULT_COMPILED = DEFAULT_TRUSTED_PROXY_CIDRS.map(parseCidr).filter(
  (x): x is ParsedCidr => x !== null,
);

export function resolveClientIp(headers: HeaderReader): string {
  const extra = process.env.TRUSTED_PROXY_CIDRS?.trim();
  const compiled = extra
    ? [
        ...DEFAULT_COMPILED,
        ...extra
          .split(",")
          .map((s) => parseCidr(s))
          .filter((x): x is ParsedCidr => x !== null),
      ]
    : DEFAULT_COMPILED;

  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const hops = xff
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    for (let i = hops.length - 1; i >= 0; i -= 1) {
      const ip = normalizeIp(hops[i]);
      if (!ip) break;
      if (!isTrustedProxyIp(ip, compiled)) return ip;
    }
    for (const hop of hops) {
      const ip = normalizeIp(hop);
      if (ip) return ip;
    }
  }

  return normalizeIp(headers.get("x-real-ip")) || "unknown";
}

interface BucketEntry {
  count: number;
  resetAt: number;
}

/**
 * Bounded process-local fixed-window rate limiter aligned with Cloudflare edge limits.
 * Eviction-resistant saturation policy: active blocked entries (`count >= maxRequests`,
 * `resetAt > now`) are never evicted under key-cardinality floods; if all remaining
 * slots are active blocks, new keys fail closed (`allowed: false`) with `Retry-After`.
 * Limitation: counters reset on container restart and do not span multiple replicas.
 */
export class BoundedApiLimiter {
  private readonly store = new Map<string, BucketEntry>();

  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number,
    private readonly maxEntries = 10_000,
  ) {}

  consume(
    key: string,
    now = Date.now(),
  ): { allowed: boolean; retryAfterSeconds: number } {
    for (const [k, v] of this.store) {
      if (v.resetAt <= now) this.store.delete(k);
    }
    const existing = this.store.get(key);
    if (!existing || existing.resetAt <= now) {
      while (this.store.size >= this.maxEntries) {
        let evictKey: string | undefined;
        let earliestReset = Infinity;
        for (const [k, v] of this.store) {
          if (v.resetAt < earliestReset) earliestReset = v.resetAt;
          if (v.count < this.maxRequests) {
            evictKey = k;
            break;
          }
        }
        if (evictKey !== undefined) {
          this.store.delete(evictKey);
        } else {
          const fallback =
            earliestReset === Infinity ? 1 : Math.ceil((earliestReset - now) / 1000);
          return { allowed: false, retryAfterSeconds: Math.max(1, fallback) };
        }
      }
      this.store.set(key, { count: 1, resetAt: now + this.windowMs });
      return { allowed: true, retryAfterSeconds: 0 };
    }
    if (existing.count >= this.maxRequests) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((existing.resetAt - now) / 1000),
        ),
      };
    }
    const nextCount = existing.count + 1;
    this.store.delete(key);
    this.store.set(key, { count: nextCount, resetAt: existing.resetAt });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  reset(): void {
    this.store.clear();
  }
}

// Aligned with Cloudflare RL rule 3f0f5a04cdce42eab9aafa6529ec045e (60 req / 10s) for direct-origin parity.
export const spotifyTokenLimiter = new BoundedApiLimiter(60, 10_000);
export const youtubeSearchLimiter = new BoundedApiLimiter(60, 10_000);

export const spotifyTokenCacheState: {
  cachedToken: string | null;
  tokenExpiryTime: number;
  inflightTokenPromise: Promise<{ access_token: string; expires_in: number }> | null;
} = {
  cachedToken: null,
  tokenExpiryTime: 0,
  inflightTokenPromise: null,
};

export function resetSpotifyTokenStateForTest(): void {
  spotifyTokenCacheState.cachedToken = null;
  spotifyTokenCacheState.tokenExpiryTime = 0;
  spotifyTokenCacheState.inflightTokenPromise = null;
  spotifyTokenLimiter.reset();
}
