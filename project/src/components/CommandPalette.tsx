import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface PaletteItem {
  label: string;
  action: () => void;
  keywords: string;
}

export function CommandPalette() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const scrollOrNavigate = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const items: PaletteItem[] = useMemo(
    () => [
      { label: 'Go to Projects', action: () => scrollOrNavigate('projects'), keywords: 'projects work portfolio' },
      { label: 'Open Case Studies', action: () => scrollOrNavigate('projects'), keywords: 'case studies architecture' },
      { label: 'Go to Now Page', action: () => navigate('/now'), keywords: 'now current learning' },
      { label: 'Go to Writing', action: () => navigate('/writing'), keywords: 'blog writing notes' },
      { label: 'Go to Contact', action: () => scrollOrNavigate('contact'), keywords: 'contact hire email' },
      {
        label: 'Open GitHub Profile',
        action: () => window.open('https://github.com/dinesh-mca12', '_blank'),
        keywords: 'github profile',
      },
      {
        label: 'Download Resume',
        action: () => scrollOrNavigate('resume'),
        keywords: 'resume cv download',
      },
    ],
    [location.pathname, navigate]
  );

  const filtered = items.filter((item) => {
    const q = query.toLowerCase().trim();
    if (!q) {
      return true;
    }
    return `${item.label} ${item.keywords}`.toLowerCase().includes(q);
  });

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[80] bg-black/70 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        className="mx-auto mt-24 w-full max-w-xl rounded-xl border border-white/20 bg-gray-900 p-4"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a command..."
          className="mb-4 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-3 text-white outline-none"
          autoFocus
        />
        <div className="space-y-2">
          {filtered.map((item) => (
            <button
              key={item.label}
              className="w-full rounded-lg border border-white/10 px-3 py-3 text-left text-sm text-gray-200 hover:bg-white/10"
              onClick={() => {
                item.action();
                setOpen(false);
                setQuery('');
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
