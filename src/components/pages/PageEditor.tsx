'use client';

import { useState, useEffect } from 'react';
import { Trash2, Plus, Eye, Edit3, Check } from 'lucide-react';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Page } from '@/types';
import { cn } from '@/lib/utils';

interface PageEditorProps {
  pages: Page[];
  onCreate: (title: string, content?: string) => Promise<string | undefined>;
  onUpdate: (id: string, title: string, content: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export default function PageEditor({ pages, onCreate, onUpdate, onRemove }: PageEditorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [creating, setCreating] = useState(false);

  const selectedPage = pages.find((p) => p.id === selectedId);

  useEffect(() => {
    if (selectedPage) {
      setTitle(selectedPage.title);
      setContent(selectedPage.content || '');
      setPreview(false);
    }
  }, [selectedId, selectedPage]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setCreating(true);
    try {
      const id = await onCreate(newTitle.trim());
      if (id) {
        setSelectedId(id);
        setNewTitle('');
        toast.success('Page created');
      }
    } catch {
      toast.error('Failed to create page.');
    } finally {
      setCreating(false);
    }
  };

  const handleSave = async () => {
    if (!selectedId || !title.trim()) return;
    setSaving(true);
    try {
      await onUpdate(selectedId, title, content);
      toast.success('Saved');
    } catch {
      toast.error('Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (page: Page) => {
    try {
      await onRemove(page.id);
      if (selectedId === page.id) {
        setSelectedId(null);
        setTitle('');
        setContent('');
      }
      toast.success(`"${page.title}" deleted`);
    } catch {
      toast.error('Failed to delete page.');
    }
  };

  return (
    <div className="flex gap-0 h-[calc(100vh-120px)] md:h-[calc(100vh-80px)]">
      {/* Pages list */}
      <div className="w-52 flex-shrink-0 border-r border-[#1a1a1a] flex flex-col">
        <div className="p-3 border-b border-[#1a1a1a]">
          <form onSubmit={handleCreate} className="flex gap-1.5">
            <Input
              placeholder="New page..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="text-xs h-8"
            />
            <Button type="submit" disabled={creating || !newTitle.trim()} size="icon" className="h-8 w-8 flex-shrink-0">
              <Plus size={12} />
            </Button>
          </form>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {pages.length === 0 ? (
            <p className="text-[#2a2a2a] text-[10px] tracking-widest text-center py-8 px-3">
              No pages yet
            </p>
          ) : (
            pages.map((page) => (
              <div
                key={page.id}
                className={cn(
                  'flex items-center justify-between px-3 py-2 cursor-pointer group transition-colors',
                  selectedId === page.id
                    ? 'bg-[#1a1a1a] border-l border-[#c9a84c]'
                    : 'hover:bg-[#111] border-l border-transparent',
                )}
                onClick={() => setSelectedId(page.id)}
              >
                <span
                  className={cn(
                    'text-xs truncate',
                    selectedId === page.id ? 'text-[#f5f5f0]' : 'text-[#6b7280]',
                  )}
                >
                  {page.title}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(page);
                  }}
                  className="text-[#2a2a2a] hover:text-[#ef4444] transition-colors opacity-0 group-hover:opacity-100 ml-1 flex-shrink-0"
                >
                  <Trash2 size={11} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col min-w-0">
        {selectedPage ? (
          <>
            {/* Editor toolbar */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-[#1a1a1a]">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-none bg-transparent text-lg font-serif text-[#f5f5f0] p-0 h-auto focus:ring-0 focus:border-none"
                placeholder="Title..."
              />
              <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                <button
                  onClick={() => setPreview(!preview)}
                  className={cn(
                    'p-1.5 transition-colors',
                    preview
                      ? 'text-[#c9a84c]'
                      : 'text-[#4a4a4a] hover:text-[#f5f5f0]',
                  )}
                  title={preview ? 'Edit' : 'Preview'}
                >
                  {preview ? <Edit3 size={14} /> : <Eye size={14} />}
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#c9a84c] text-[#0f0f0f] text-xs font-medium tracking-wide disabled:opacity-50 transition-opacity"
                >
                  <Check size={12} />
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>

            {/* Content area */}
            <div className="flex-1 overflow-auto">
              {preview ? (
                <div className="p-6 max-w-2xl markdown-content">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                </div>
              ) : (
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write in markdown..."
                  className="w-full h-full border-none bg-transparent resize-none text-sm text-[#9ca3af] focus:ring-0 p-6 min-h-full font-mono leading-relaxed"
                />
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-[#2a2a2a] text-xs tracking-widest">
              Select or create a page
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
