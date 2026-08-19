'use client';

import { useLicenseData } from '@/components/license-provider';
import { LICENSE_CONFIG } from '@/lib/license-config';
import SocialModule from '@/components/dashboard/modules/social';

export default function SocialPage() {
  const { config, refresh } = useLicenseData();
  const key = typeof window !== 'undefined' ? localStorage.getItem('TAKNEEK_LICENSE_KEY') || '' : '';

  return (
    <SocialModule
      license={{ key, hubUrl: LICENSE_CONFIG.LICENSE_SERVER_URL, owner: config?.clinicName }}
      refresh={refresh}
    />
  );
}
