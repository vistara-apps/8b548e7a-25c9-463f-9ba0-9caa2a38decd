import { AppShell } from '@/components/AppShell';
import { ArticleGrid } from '@/components/ArticleGrid';

export default function ArticlesPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto py-12 px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Explore Articles</h1>
          <p className="text-gray-400">Discover premium content from talented writers</p>
        </div>
        <ArticleGrid />
      </div>
    </AppShell>
  );
}
