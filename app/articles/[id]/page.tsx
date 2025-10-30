import { AppShell } from '@/components/AppShell';
import { ArticleViewer } from '@/components/ArticleViewer';

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <AppShell>
      <ArticleViewer articleId={id} />
    </AppShell>
  );
}
