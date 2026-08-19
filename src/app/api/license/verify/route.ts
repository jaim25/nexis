// LOCAL DEV MOCK ONLY. Stands in for the real Takneek Hub's /api/license/verify
// so the license gate resolves during local development without a separate
// process/port (which turned out not to be reachable from a real browser in
// this environment). Production must point NEXT_PUBLIC_TAKNEEK_HUB_URL at the
// real Hub, not this app's own origin — but that's a deploy-config setting,
// not something this route can trust. If a build ever ships with this file
// still in the bundle and NODE_ENV isn't 'development', refuse to answer
// rather than hand out a free Pro-plan unlock to anyone who finds the path.
import { NextResponse } from 'next/server';

export async function POST() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ status: 'ERROR', message: 'Mock license route disabled' }, { status: 403 });
  }

  return NextResponse.json({
    status: 'VALID',
    config: {
      clinicName: 'Agrawal Mathur & Associates',
      ownerName: 'Demo Owner',
      plan: 'Pro',
      daysRemaining: 342,
      tenantId: 'demo-tenant',
    },
    modules: ['Clients', 'Compliance', 'Documents'],
    marketplace: [],
    moduleScripts: {},
    navigation: [
      { moduleId: 'Clients', label: 'Clients', href: '/dashboard/clients', icon: '/icons/crowd.png' },
      { moduleId: 'Compliance', label: 'Compliance', href: '/dashboard/compliance', icon: '/icons/data.png' },
      { moduleId: 'Documents', label: 'Documents', href: '/dashboard/documents', icon: '/icons/data.png' },
    ],
  });
}
