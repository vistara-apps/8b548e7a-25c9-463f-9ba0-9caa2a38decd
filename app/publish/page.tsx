import { AppShell } from '@/components/AppShell';
import { PublishArticleForm } from '@/components/PublishArticleForm';

export default function PublishPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto py-12 px-6">
        <h1 className="text-4xl font-bold mb-2">Publish Your Article</h1>
        <p className="text-gray-400 mb-8">Share your knowledge and earn BNB from your readers</p>
        <PublishArticleForm />
      </div>
    </AppShell>
  );
}
