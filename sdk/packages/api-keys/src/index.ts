import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

export interface ApiKeyAudience {
  operations: readonly string[];
  maxTtlSeconds?: number;
  minTtlSeconds?: number;
  ttlStepSeconds?: number;
}
export interface ApiKeyGrant {
  audience: string;
  operations: readonly string[];
  ttlSeconds: number;
}
export interface ApiKeyMetadata {
  id: string;
  ownerId: string;
  audience: string;
  operations: readonly string[];
  createdAt: number;
  expiresAt: number;
  revokedAt: number | null;
}
export interface ApiKeyRecord extends ApiKeyMetadata { tokenHash: string }
export interface ApiKeyOptions {
  prefix: string;
  catalog: Readonly<Record<string, ApiKeyAudience>>;
  authorizeIssue: (actorId: string, grant: ApiKeyGrant) => boolean;
  authorizeRevoke: (actorId: string, id: string) => boolean;
  persist: (record: ApiKeyRecord) => void;
  findByHash: (hash: string) => ApiKeyRecord | undefined;
  markRevoked: (id: string, now: number) => boolean;
  ownerEligible: (ownerId: string) => boolean;
  now?: () => number;
}
export class ApiKeyError extends Error {
  constructor(public readonly code: "invalid_request" | "forbidden" | "not_found") {
    super(code); this.name = "ApiKeyError";
  }
}
/** Legacy-compatible lowercase SHA-256 hex over the complete opaque token. */
export const hashApiKey = (token: string): string => createHash("sha256").update(token).digest("hex");
const invalid = (): never => { throw new ApiKeyError("invalid_request"); };
const positive = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) > 0;
function sync<T>(value: T): T {
  if (value !== null && (typeof value === "object" || typeof value === "function") && "then" in value)
    throw new TypeError("API key callbacks must be synchronous");
  return value;
}
const text = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value === value.trim();
function metadata(row: ApiKeyMetadata): ApiKeyMetadata {
  return { id: row.id, ownerId: row.ownerId, audience: row.audience, operations: [...row.operations], createdAt: row.createdAt, expiresAt: row.expiresAt, revokedAt: row.revokedAt };
}
/** The product owns transactions, durable storage, audit and role/resource policy. */
export function createApiKeyService(options: ApiKeyOptions) {
  if (!options || typeof options.prefix !== "string" || !/^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(options.prefix)) invalid();
  for (const name of ["authorizeIssue", "authorizeRevoke", "persist", "findByHash", "markRevoked", "ownerEligible"] as const)
    if (typeof options[name] !== "function") throw new TypeError(`Required callback: ${name}`);
  const catalog = new Map<string, ApiKeyAudience>();
  if (!options.catalog || typeof options.catalog !== "object") invalid();
  for (const [audience, policy] of Object.entries(options.catalog)) {
    if (!text(audience) || !policy || !Array.isArray(policy.operations) || !policy.operations.length ||
      Array.from(policy.operations).some(operation => !text(operation)) || new Set(policy.operations).size !== policy.operations.length ||
      !positive(policy.minTtlSeconds ?? 1) || !positive(policy.ttlStepSeconds ?? 1) ||
      (policy.maxTtlSeconds !== undefined && (!positive(policy.maxTtlSeconds) || (policy.minTtlSeconds ?? 1) > policy.maxTtlSeconds))) invalid();
    catalog.set(audience, { ...policy, operations: [...policy.operations] });
  }
  if (!catalog.size) invalid();
  const now = () => {
    const value = sync((options.now ?? Date.now)());
    if (!Number.isSafeInteger(value) || value < 0) throw new TypeError("Invalid API key clock");
    return value;
  };
  function operationsValid(audience: unknown, operations: unknown): operations is string[] {
    const policy = typeof audience === "string" ? catalog.get(audience) : undefined;
    return !!policy && Array.isArray(operations) && operations.length > 0 &&
      Array.from(operations).every(operation => typeof operation === "string" && policy.operations.includes(operation)) &&
      new Set(operations).size === operations.length;
  }
  const tokenPattern = new RegExp(`^${options.prefix}[A-Za-z0-9_-]{43}$`);
  return {
    issue(actorId: string, input: ApiKeyGrant): { token: string; key: ApiKeyMetadata } {
      if (!text(actorId) || !input || !operationsValid(input.audience, input.operations)) invalid();
      const policy = catalog.get(input.audience)!;
      if (!positive(input.ttlSeconds) || input.ttlSeconds < (policy.minTtlSeconds ?? 1) ||
        (policy.maxTtlSeconds !== undefined && input.ttlSeconds > policy.maxTtlSeconds) || input.ttlSeconds % (policy.ttlStepSeconds ?? 1)) invalid();
      // Canonical product catalog order also preserves existing persisted scopes.
      const grant = Object.freeze({ audience: input.audience, operations: Object.freeze(policy.operations.filter(operation => input.operations.includes(operation))), ttlSeconds: input.ttlSeconds });
      if (sync(options.authorizeIssue(actorId, grant)) !== true || sync(options.ownerEligible(actorId)) !== true)
        throw new ApiKeyError("forbidden");
      const createdAt = now();
      const expiresAt = Math.floor((createdAt + input.ttlSeconds * 1000) / 1000) * 1000;
      if (!Number.isFinite(new Date(expiresAt).getTime()) || expiresAt <= createdAt) invalid();
      const token = options.prefix + randomBytes(32).toString("base64url");
      const row = Object.freeze({ id: randomUUID(), ownerId: actorId, audience: grant.audience, operations: grant.operations, createdAt, expiresAt, revokedAt: null, tokenHash: hashApiKey(token) });
      sync(options.persist(row));
      return { token, key: metadata(row) };
    },
    verify(token: unknown, request: { audience: unknown; operation: unknown }): { active: false } | { active: true; key: ApiKeyMetadata } {
      if (typeof token !== "string" || !tokenPattern.test(token) || !request || typeof request.audience !== "string" ||
        typeof request.operation !== "string" || !catalog.get(request.audience)?.operations.includes(request.operation)) return { active: false };
      const hash = hashApiKey(token);
      const row = sync(options.findByHash(hash));
      const current = now();
      if (!row || typeof row.tokenHash !== "string" || !/^[a-f0-9]{64}$/.test(row.tokenHash) ||
        !timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(row.tokenHash, "hex")) || !text(row.id) || !text(row.ownerId) ||
        row.audience !== request.audience || !operationsValid(row.audience, row.operations) || !row.operations.includes(request.operation) ||
        row.revokedAt !== null || !Number.isSafeInteger(row.createdAt) || row.createdAt < 0 || row.createdAt > current ||
        !Number.isSafeInteger(row.expiresAt) || row.expiresAt <= current || row.expiresAt <= row.createdAt ||
        sync(options.ownerEligible(row.ownerId)) !== true) return { active: false };
      return { active: true, key: metadata(row) };
    },
    revoke(actorId: string, id: string): void {
      if (sync(options.authorizeRevoke(actorId, id)) !== true) throw new ApiKeyError("forbidden");
      if (!text(actorId) || !text(id)) invalid();
      if (sync(options.markRevoked(id, now())) !== true) throw new ApiKeyError("not_found");
    },
  };
}
