import { motion } from 'framer-motion';
import { useNowUpdates } from '../hooks/usePortfolioExtras';

const statusClass = {
  'in-progress': 'text-amber-300 border-amber-500/40',
  shipping: 'text-cyan-300 border-cyan-500/40',
  learning: 'text-green-300 border-green-500/40',
};

export function NowSection() {
  const { data } = useNowUpdates();

  return (
    <section id="now" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Now
          </h2>
          <p className="text-gray-400">A live snapshot of what I am building, shipping, and learning this month.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {data.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <span
                className={`mb-3 inline-block rounded-full border px-3 py-1 text-xs uppercase tracking-wider ${statusClass[item.status]}`}
              >
                {item.status}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-gray-400">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
