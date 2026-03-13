import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useFaq } from '../hooks/usePortfolioExtras';

export function FAQSection() {
  const { data } = useFaq();
  const [openId, setOpenId] = useState<string>(data[0]?.id || '');

  return (
    <section id="faq" className="bg-gray-900/40 px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-center text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          FAQ
        </h2>
        <div className="space-y-4">
          {data.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className="rounded-xl border border-white/10 bg-white/5">
                <button
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <span className="font-semibold text-white">{item.question}</span>
                  <ChevronDown className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                {isOpen && <p className="px-5 pb-5 text-gray-400">{item.answer}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
