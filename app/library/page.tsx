import { AppShell } from '@/components/AppShell';
import { MyLibrary } from '@/components/MyLibrary';

export default function LibraryPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto py-12 px-6">
        <h1 className="text-4xl font-bold mb-8">My Library</h1>
        <MyLibrary />
      </div>
    </AppShell>
  );
}
