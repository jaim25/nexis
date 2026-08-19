export const LICENSE_CONFIG = {
  LICENSE_SERVER_URL: process.env.NEXT_PUBLIC_TAKNEEK_HUB_URL || 'http://localhost:9003',
  APP_ID: process.env.NEXT_PUBLIC_APP_ID || 'CA_PRO_V1',
  // This deployment's own license key, baked in at build time by the Takneek
  // Command Center for this client (Agrawal Mathur & Associates).
  LICENSE_KEY: process.env.NEXT_PUBLIC_TAKNEEK_LICENSE_KEY || '',
  HANDSHAKE_ENDPOINT: '/api/license/verify',
  // Verifies (never signs) a cached entitlement offline when the Hub can't
  // be reached — see lib/entitlement-verify.ts.
  VERIFY_PUBLIC_KEY: process.env.NEXT_PUBLIC_TAKNEEK_VERIFY_PUBLIC_KEY || ''
};
