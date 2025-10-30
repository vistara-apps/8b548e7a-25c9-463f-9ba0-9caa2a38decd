import { AppShell } from '@/components/AppShell';
import { AuthorDashboard } from '@/components/AuthorDashboard';

export default function DashboardPage() {
  return (
    <AppShell variant="dashboard">
      <AuthorDashboard />
    </AppShell>
  );
}
