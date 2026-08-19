// Verifies a Hub-signed entitlement offline (Web Crypto — browser-native, no
// dependency). Used only as a fallback when a live handshake fails: the
// public key can confirm a signature the Hub actually produced, but can
// never forge one, so a tampered or hand-fabricated localStorage entry is
// worthless. See hooks/use-license.ts for where this feeds the fallback path.
export interface EntitlementPayload {
  licenseKey: string;
  appId: string;
  domain: string;
  modules: string[];
  iat: number;
  exp: number;
}

const keyCache = new Map<string, Promise<CryptoKey>>();

function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function getPublicKey(pem: string): Promise<CryptoKey> {
  let cached = keyCache.get(pem);
  if (!cached) {
    // Stored as one .env line with the PEM's real newlines escaped as
    // literal "\n" — strip both that literal sequence and real whitespace,
    // since env loaders differ on whether they unescape it themselves.
    const der = base64ToBytes(pem.replace(/-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----|\\n|\s/g, ''));
    cached = crypto.subtle.importKey('spki', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    keyCache.set(pem, cached);
  }
  return cached;
}

export async function verifyEntitlement(
  entitlement: string,
  signature: string,
  publicKeyPem: string
): Promise<EntitlementPayload | null> {
  try {
    if (!publicKeyPem) return null;
    const key = await getPublicKey(publicKeyPem);
    const ok = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      key,
      base64ToBytes(signature),
      new TextEncoder().encode(entitlement)
    );
    if (!ok) return null;
    return JSON.parse(entitlement) as EntitlementPayload;
  } catch {
    return null;
  }
}
