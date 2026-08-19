// Fetch wrapper for calling the Hub's /api/module/* routes — same contract
// takneek-modules/shared/api-client.ts uses on the Hub side for dental/eye,
// vendored here since CA can't import across repos.
export interface ModuleLicense {
  key: string;
  hubUrl: string;
  owner?: string;
}

export async function moduleApiFetch(license: ModuleLicense, path: string, init?: RequestInit) {
  const res = await fetch(`${license.hubUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-license-key': license.key,
      ...(init?.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}
