import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { NowSection } from '../components/NowSection';

export function NowPage() {
  return (
    <main className="pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-cyan-300">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
      <NowSection />
    </main>
  );
}
