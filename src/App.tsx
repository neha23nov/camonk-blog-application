import { useState } from 'react';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { CreateBlogDialog } from './components/CreateBlogDialog';
import { BookOpen } from 'lucide-react';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-bold">CA Monk Blog</h1>
              <p className="text-sm text-muted-foreground">
                Stay updated with the latest trends in finance, accounting, and career growth
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 space-y-4">
            <div className="sticky top-6">
              <div className="mb-4">
                <CreateBlogDialog />
              </div>
              <div className="bg-card rounded-lg border p-4">
                <h2 className="text-lg font-semibold mb-4">Latest Articles</h2>
                <div className="max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
                  <BlogList
                    selectedBlogId={selectedBlogId}
                    onSelectBlog={setSelectedBlogId}
                  />
                </div>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-8">
            <BlogDetail blogId={selectedBlogId} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
