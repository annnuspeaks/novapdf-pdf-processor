import { useMemo, useState } from 'react';
import { tools, type ToolCategory } from '../../tools';
import ToolCard from './ToolCard';

const categories: Array<'All Tools' | ToolCategory> = [
  'All Tools', 'Convert Files', 'Organize PDF', 'Edit PDF', 'Extract Content', 'PDF Security',
];

export default function ToolGrid() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All Tools');
  const [query, setQuery] = useState('');
  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return tools.filter(tool =>
      (category === 'All Tools' || tool.category === category) &&
      (!normalizedQuery || `${tool.title} ${tool.description} ${tool.formats} ${tool.category}`.toLowerCase().includes(normalizedQuery))
    );
  }, [category, query]);
  const activeCount = tools.filter(tool => tool.active).length;

  return <div className="tool-browser">
    <div className="tool-browser-toolbar">
      <label className="tool-search-label">
        <span className="sr-only">Search tools</span>
        <input className="tool-search" type="search" placeholder="Search tools…" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <span className="tool-summary"><strong>{activeCount} Active</strong><span>·</span>{tools.length - activeCount} Coming Soon</span>
    </div>
    <div className="tool-category-filters" aria-label="Filter tools by category">
      {categories.map(item => <button key={item} type="button" className={`tool-filter ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <div className="tool-grid">
      {filteredTools.map((tool, index) => <ToolCard key={tool.slug} tool={tool} index={index} />)}
    </div>
    {filteredTools.length === 0 && <p className="tool-empty-state">No tools match your search. Try another name or category.</p>}
  </div>;
}
