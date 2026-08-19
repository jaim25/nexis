'use client';

import { useLicenseData } from '@/components/license-provider';
import { LICENSE_CONFIG } from '@/lib/license-config';
import BlogModule from '@/components/dashboard/modules/blog';

export default function BlogPage() {
  const { config, refresh } = useLicenseData();
  const key = typeof window !== 'undefined' ? localStorage.getItem('TAKNEEK_LICENSE_KEY') || '' : '';

  return (
    <BlogModule
      license={{ key, hubUrl: LICENSE_CONFIG.LICENSE_SERVER_URL, owner: config?.clinicName }}
      refresh={refresh}
    />
  );
}
