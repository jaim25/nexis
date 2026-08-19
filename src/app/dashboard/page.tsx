import { redirect } from 'next/navigation';

// Clients is the only module built so far — no landing page worth having
// until there's a second one to choose between.
export default function DashboardPage() {
  redirect('/dashboard/clients');
}
