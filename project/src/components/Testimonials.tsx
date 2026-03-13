import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useTestimonials } from '../hooks/usePortfolioExtras';

export function Testimonials() {
  const { data } = useTestimonials();

  return (
    <section id="testimonials" className="px-6 py-20 bg-gray-900/40">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Testimonials
          </h2>
          <p className="text-gray-400">What collaborators and clients say about working with me.</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {data.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
            >
              <Quote className="mb-4 text-cyan-400" size={18} />
              <p className="mb-5 text-gray-200">"{item.quote}"</p>
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-sm text-gray-400">
                {item.role} · {item.company}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
