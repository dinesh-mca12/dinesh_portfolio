import { useState } from 'react';

const nodes = [
  { id: 'frontend', title: 'Frontend', detail: 'React + TypeScript + Framer Motion + Tailwind' },
  { id: 'api', title: 'Data Layer', detail: 'Supabase JS client with typed hooks and fallback content' },
  { id: 'db', title: 'Database', detail: 'PostgreSQL with RLS policies, content tables, and analytics tables' },
  { id: 'insights', title: 'Insights', detail: 'GitHub APIs, OpenAlex citations, and metrics dashboard cards' },
];

export function ArchitectureDiagram() {
  const [active, setActive] = useState(nodes[0].id);
  return (
    <section id="architecture" className="bg-gray-900/40 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Interactive Architecture
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <svg viewBox="0 0 520 300" className="w-full">
              <line x1="140" y1="80" x2="260" y2="80" stroke="#5eead4" strokeOpacity="0.6" />
              <line x1="380" y1="80" x2="380" y2="190" stroke="#5eead4" strokeOpacity="0.6" />
              <line x1="260" y1="190" x2="140" y2="190" stroke="#5eead4" strokeOpacity="0.6" />

              {nodes.map((node, index) => {
                const coords = [
                  { x: 20, y: 40 },
                  { x: 200, y: 40 },
                  { x: 200, y: 150 },
                  { x: 20, y: 150 },
                ][index];
                const isActive = active === node.id;
                return (
                  <g key={node.id} onMouseEnter={() => setActive(node.id)}>
                    <rect
                      x={coords.x}
                      y={coords.y}
                      width="160"
                      height="70"
                      rx="12"
                      fill={isActive ? 'rgba(34, 211, 238, 0.25)' : 'rgba(255, 255, 255, 0.06)'}
                      stroke={isActive ? 'rgba(103, 232, 249, 1)' : 'rgba(255, 255, 255, 0.2)'}
                    />
                    <text x={coords.x + 15} y={coords.y + 40} fill="white" fontSize="16" fontWeight="600">
                      {node.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <aside className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="mb-2 text-xs uppercase tracking-wider text-gray-400">Hovered component</p>
            <h3 className="mb-3 text-2xl font-semibold text-white">
              {nodes.find((n) => n.id === active)?.title || 'Architecture'}
            </h3>
            <p className="text-gray-300">{nodes.find((n) => n.id === active)?.detail}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
