import { Palette } from 'lucide-react';
import { ThemePersonality } from '../config/site';

interface ThemeSwitcherProps {
  theme: ThemePersonality;
  onChange: (theme: ThemePersonality) => void;
}

const options: Array<{ key: ThemePersonality; label: string }> = [
  { key: 'neon', label: 'Neon Tech' },
  { key: 'sunset', label: 'Sunset Editorial' },
  { key: 'oceanic', label: 'Oceanic Minimal' },
  { key: 'forest', label: 'Forest Terminal' },
];

export function ThemeSwitcher({ theme, onChange }: ThemeSwitcherProps) {
  return (
    <div className="fixed bottom-5 right-5 z-[70] rounded-xl border border-white/20 bg-gray-900/90 p-3 backdrop-blur-md">
      <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-gray-300">
        <Palette size={14} /> Theme
      </div>
      <div className="grid gap-2">
        {options.map((opt) => (
          <button
            key={opt.key}
            onClick={() => onChange(opt.key)}
            className={`rounded-md px-3 py-2 text-left text-xs transition ${
              theme === opt.key ? 'bg-cyan-500/25 text-cyan-200' : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
