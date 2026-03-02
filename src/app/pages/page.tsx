'use client';

import AuthGuard from '@/components/auth/AuthGuard';
import AppLayout from '@/components/layout/AppLayout';
import PageEditor from '@/components/pages/PageEditor';
import { useAuth } from '@/contexts/AuthContext';
import { usePages } from '@/hooks/usePages';

export default function PagesPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <PagesContent />
      </AppLayout>
    </AuthGuard>
  );
}

function PagesContent() {
  const { user } = useAuth();
  const { pages, loading, createPage, updatePage, removePage } = usePages(user?.uid);

  return (
    <div className="animate-fade-in h-full flex flex-col">
      <div className="px-6 pt-6 pb-4 md:px-8">
        <h1 className="font-serif text-[#f5f5f0] text-2xl mb-1">Pages</h1>
        <p className="text-[#4a4a4a] text-xs tracking-wide">
          Thoughts, plans, and notes in markdown.
        </p>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <span className="text-[#2a2a2a] text-xs tracking-widest animate-pulse">loading...</span>
        </div>
      ) : (
        <div className="flex-1 min-h-0">
          <PageEditor
            pages={pages}
            onCreate={createPage}
            onUpdate={updatePage}
            onRemove={removePage}
          />
        </div>
      )}
    </div>
  );
}
