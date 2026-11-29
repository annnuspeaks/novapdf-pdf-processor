import { useMemo, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { tools } from '../../tools';

type SidebarTool = {
  id: string;
  title: string;
  slug: string;
  icon: string;
  active: boolean;
};

type ToolGroup = {
  id: string;
  title: string;
  icon: string;
  tools: SidebarTool[];
};

const ACTIVE_TITLES = new Set([
  'Images to PDF',
  'Merge PDFs',
  'Split / Extract Pages',
  'Rotate PDF',
  'Extract Text',
]);

const slugify = (title: string) => title.toLowerCase()
  .replace(/\//g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const TOOL_GROUPS: ToolGroup[] = [
  {
    id: 'convert', title: 'Convert Files', icon: '⇄', tools: [
      { id: 'p6-1', title: 'Images to PDF', slug: 'images-to-pdf', icon: '▧', active: true },
      { id: 'p6-7', title: 'PDF to Image', slug: 'pdf-to-image', icon: '▧', active: false },
      { id: 'p6-11', title: 'PDF to Word', slug: 'pdf-to-word', icon: 'W', active: false },
      { id: 'p6-12', title: 'Word to PDF', slug: 'word-to-pdf', icon: 'W', active: false },
      { id: 'p6-13', title: 'PPT to PDF', slug: 'ppt-to-pdf', icon: '▤', active: false },
      { id: 'p6-14', title: 'Excel to PDF', slug: 'excel-to-pdf', icon: '▦', active: false },
      { id: 'p6-15', title: 'Markdown to PDF', slug: 'markdown-to-pdf', icon: 'M', active: false },
      { id: 'p6-16', title: 'PDF to Markdown', slug: 'pdf-to-markdown', icon: 'M', active: false },
    ],
  },
  {
    id: 'organize', title: 'Organize PDF', icon: '▤', tools: [
      { id: 'p6-2', title: 'Merge PDFs', slug: 'merge-pdfs', icon: '⊕', active: true },
      { id: 'p6-3', title: 'Split / Extract Pages', slug: 'extract-pages', icon: '⇥', active: true },
      { id: 'p6-8', title: 'Delete PDF Pages', slug: 'delete-pdf-pages', icon: '⌫', active: false },
      { id: 'p6-9', title: 'Reorder PDF Pages', slug: 'reorder-pdf-pages', icon: '↕', active: false },
    ],
  },
  {
    id: 'edit', title: 'Edit PDF', icon: '✎', tools: [
      { id: 'p6-4', title: 'Rotate PDF', slug: 'rotate-pdf', icon: '⟳', active: true },
      { id: 'p6-6', title: 'Compress PDF', slug: 'compress-pdf', icon: '⇲', active: false },
    ],
  },
  {
    id: 'extract', title: 'Extract Content', icon: '≡', tools: [
      { id: 'p6-5', title: 'Extract Text', slug: 'extract-text', icon: '¶', active: true },
    ],
  },
  {
    id: 'secure', title: 'PDF Security', icon: '♧', tools: [
      { id: 'p6-10', title: 'Protect PDF', slug: 'protect-pdf', icon: '♙', active: false },
    ],
  },
];

export default function Sidebar() {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['convert', 'organize', 'edit', 'extract', 'secure']);

  // Use the existing registry as the source of truth for working routes/titles.
  const registeredTools = useMemo(() => new Map(tools.map(tool => [tool.title, tool])), []);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(current => current.includes(groupId)
      ? current.filter(id => id !== groupId)
      : [...current, groupId]);
  };

  return (
    <aside className="sidebar">
      <Link to="/" className="brand" aria-label="NOVA PDF home">
        <img className="brand-logo" src="/images/nova-pdf-logo.png" alt="NOVA PDF" />
      </Link>

      <p className="nav-label">WORKSPACE</p>
      <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <span>▦</span><span className="nav-link-title">Dashboard</span>
      </NavLink>

      <p className="nav-label tools-label">YOUR TOOLS</p>
      <nav className="tool-groups" aria-label="PDF tools">
        {TOOL_GROUPS.map(group => {
          const expanded = expandedGroups.includes(group.id);
          const activeCount = group.tools.filter(tool => ACTIVE_TITLES.has(tool.title) && tool.active).length;
          return (
            <section className="tool-group" key={group.id}>
              <button
                type="button"
                className={`tool-group-toggle ${expanded ? 'is-expanded' : ''}`}
                aria-expanded={expanded}
                aria-controls={`tool-group-${group.id}`}
                onClick={() => toggleGroup(group.id)}
              >
                <span className="tool-group-icon" aria-hidden="true">{group.icon}</span>
                <span className="tool-group-name">{group.title}</span>
                <span className={`tool-group-status ${activeCount === 0 ? 'is-soon' : ''}`}>
                  {activeCount === 0 ? 'Soon' : `${activeCount} Active`}
                </span>
                <span className="tool-group-chevron" aria-hidden="true">{expanded ? '⌄' : '›'}</span>
              </button>

              {expanded && (
                <div className="tool-group-items" id={`tool-group-${group.id}`}>
                  {group.tools.map(tool => {
                    const registered = registeredTools.get(tool.title);
                    const slug = registered?.slug ?? tool.slug ?? slugify(tool.title);
                    const isAvailable = Boolean(registered) && ACTIVE_TITLES.has(tool.title);
                    const itemContent = (
                      <>
                        <span className="tool-item-icon" aria-hidden="true">{tool.icon}</span>
                        <span className="nav-link-title">{tool.title}</span>
                        {!isAvailable && <span className="tool-item-soon">Soon</span>}
                      </>
                    );

                    return isAvailable ? (
                      <NavLink
                        key={tool.id}
                        to={`/tools/${slug}`}
                        className={({ isActive }) => `nav-link tool-item ${isActive ? 'active' : ''} is-available`}
                        title={tool.title}
                      >
                        {itemContent}
                      </NavLink>
                    ) : (
                      <div key={tool.id} className="nav-link tool-item is-pending" aria-disabled="true" title={`${tool.title} — Available Soon`}>
                        {itemContent}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </nav>

      <div className="sidebar-bottom"><span className="status-dot" /> Free tools · No paid APIs</div>
    </aside>
  );
}
