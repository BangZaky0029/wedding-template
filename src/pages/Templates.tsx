import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { templates, getTemplatesByCategory } from '@/data/templates';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const categories = [
  { id: 'all', label: 'All Templates' },
  { id: 'elegant', label: 'Elegant' },
  { id: 'floral', label: 'Floral' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'traditional', label: 'Traditional' },
];

const categoryColors: Record<string, string> = {
  elegant: 'bg-primary/20 text-primary',
  floral: 'bg-accent text-accent-foreground',
  minimal: 'bg-muted text-muted-foreground',
  traditional: 'bg-wedding-gold/20 text-foreground',
};

const Templates = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredTemplates = getTemplatesByCategory(activeCategory).filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEditTemplate = (templateId: string) => {
    navigate(`/editor/${templateId}`);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 bg-background">
        {/* Header */}
        <section className="bg-romantic py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
              Wedding Invitation Templates
            </h1>
            <p className="mx-auto max-w-2xl font-sans text-muted-foreground">
              Choose from our beautiful collection of wedding invitation designs. 
              Each template is fully customizable to match your style.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 font-sans text-sm font-medium transition-all ${
                      activeCategory === cat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Template Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {filteredTemplates.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-sans text-lg text-muted-foreground">
                  No templates found. Try a different search or category.
                </p>
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredTemplates.map((template, index) => (
                  <div 
                    key={template.id}
                    className="card-wedding group animate-fade-in overflow-hidden"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Preview Area */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-secondary to-muted">
                      <div className="absolute inset-0 flex items-center justify-center p-8">
                        <div 
                          className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-border bg-card p-4 shadow-sm"
                        >
                          <span className="font-serif text-2xl text-foreground">
                            {template.name}
                          </span>
                          <span className={`mt-2 rounded-full px-3 py-1 text-xs capitalize ${categoryColors[template.category]}`}>
                            {template.category}
                          </span>
                        </div>
                      </div>
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-foreground/60 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button
                          onClick={() => handleEditTemplate(template.id)}
                          className="btn-wedding"
                        >
                          Edit This Template
                        </Button>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <h3 className="font-serif text-lg font-semibold text-foreground">
                        {template.name}
                      </h3>
                      <p className="mt-1 font-sans text-sm capitalize text-muted-foreground">
                        {template.category} Design
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Templates;
