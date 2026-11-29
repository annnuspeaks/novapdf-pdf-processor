import { Link } from 'react-router-dom';
import type { Tool } from '../../tools';

export default function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const content = <>
    <div className="card-top">
      <div className={`tool-icon icon-${index % 8}`}>{tool.icon}</div>
      {tool.active ? <span className="arrow">↗</span> : <span className="coming-soon-badge">Coming Soon</span>}
    </div>
    <h3>{tool.title}</h3>
    <p>{tool.description}</p>
    <div className="card-bottom">
      <span>{tool.formats}</span>
      <span className={tool.active ? 'open-label' : 'open-label upcoming-label'}>{tool.active ? 'Open tool →' : 'Coming soon'}</span>
    </div>
  </>;

  if (!tool.active) {
    return <article className="tool-card tool-card-upcoming" aria-label={`${tool.title}, coming soon`}>{content}</article>;
  }

  return <Link to={`/tools/${tool.slug}`} className="tool-card">{content}</Link>;
}
